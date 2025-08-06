import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut,
  User,
  updateProfile
} from 'firebase/auth';
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { auth, db } from '../firebase/config';

// 认证服务
export const authService = {
  // 注册用户
  register: async (email: string, password: string, displayName: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName });
    return userCredential.user;
  },

  // 登录用户
  login: async (email: string, password: string) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  },

  // 登出用户
  logout: async () => {
    await signOut(auth);
  },

  // 获取当前用户
  getCurrentUser: (): User | null => {
    return auth.currentUser;
  }
};

// 约会计划接口
export interface DatePlan {
  id?: string;
  title: string;
  description: string;
  category: 'dining' | 'outdoor' | 'cultural' | 'entertainment' | 'romantic';
  location: string;
  budget: number;
  duration: number; // 分钟
  romanticLevel: number; // 1-5星级
  userId: string;
  createdAt: Timestamp;
  scheduledDate?: Timestamp;
  status: 'draft' | 'planned' | 'completed';
  tags?: string[];
}

// Firestore服务
export const firestoreService = {
  // 创建约会计划
  createPlan: async (plan: Omit<DatePlan, 'id' | 'createdAt'>) => {
    const docRef = await addDoc(collection(db, 'datePlans'), {
      ...plan,
      createdAt: Timestamp.now()
    });
    return docRef.id;
  },

  // 获取用户的约会计划
  getUserPlans: async (userId: string): Promise<DatePlan[]> => {
    const q = query(
      collection(db, 'datePlans'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as DatePlan));
  },

  // 更新约会计划
  updatePlan: async (planId: string, updates: Partial<DatePlan>) => {
    const planRef = doc(db, 'datePlans', planId);
    await updateDoc(planRef, updates);
  },

  // 删除约会计划
  deletePlan: async (planId: string) => {
    const planRef = doc(db, 'datePlans', planId);
    await deleteDoc(planRef);
  }
};

// 用户偏好接口
export interface UserPreferences {
  id?: string;
  userId: string;
  budgetRange: [number, number];
  preferredCategories: DatePlan['category'][];
  locationPreference: string;
  romanticLevelPreference: number;
  updatedAt: Timestamp;
}

export const preferencesService = {
  // 保存用户偏好
  savePreferences: async (preferences: Omit<UserPreferences, 'id' | 'updatedAt'>) => {
    const docRef = await addDoc(collection(db, 'userPreferences'), {
      ...preferences,
      updatedAt: Timestamp.now()
    });
    return docRef.id;
  },

  // 获取用户偏好
  getUserPreferences: async (userId: string): Promise<UserPreferences | null> => {
    const q = query(
      collection(db, 'userPreferences'),
      where('userId', '==', userId)
    );
    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) return null;
    
    const doc = querySnapshot.docs[0];
    return {
      id: doc.id,
      ...doc.data()
    } as UserPreferences;
  }
};
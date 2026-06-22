import React, { createContext, useContext, useState, useEffect } from 'react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { onSnapshot, collection, doc, setDoc, deleteDoc, writeBatch, getDocs } from 'firebase/firestore';
import { Question, CaseStudyVignette } from '../types';

interface FirebaseSyncContextType {
  users: Record<string, any>;
  transactions: any[];
  announcements: any[];
  tickets: any[];
  customQuestions: Question[];
  customVignettes: CaseStudyVignette[];
  loading: boolean;
  isSyncError: boolean;
  saveUser: (email: string, userDetails: any) => Promise<void>;
  addTransaction: (tx: any) => Promise<void>;
  approveTransaction: (txId: string) => Promise<void>;
  declineTransaction: (txId: string) => Promise<void>;
  deleteTransaction: (txId: string) => Promise<void>;
  addAnnouncement: (ann: any) => Promise<void>;
  deleteAnnouncement: (annId: string) => Promise<void>;
  addTicket: (ticket: any) => Promise<void>;
  respondToTicket: (ticketId: string, response: string) => Promise<void>;
  deleteTicket: (ticketId: string) => Promise<void>;
  addCustomQuestion: (q: Question) => Promise<void>;
  addCustomVignette: (v: CaseStudyVignette) => Promise<void>;
  clearAllAdminData: () => Promise<void>;
}

const FirebaseSyncContext = createContext<FirebaseSyncContextType | undefined>(undefined);

export function FirebaseSyncProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<Record<string, any>>({});
  const [transactions, setTransactions] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [tickets, setTickets] = useState<any[]>([]);
  const [customQuestions, setCustomQuestions] = useState<Question[]>([]);
  const [customVignettes, setCustomVignettes] = useState<CaseStudyVignette[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSyncError, setIsSyncError] = useState(false);

  useEffect(() => {
    // 1. Initial Local fallback to make sure there's zero UI interruption
    try {
      const lu = localStorage.getItem('yuki_db_users');
      if (lu) setUsers(JSON.parse(lu));

      const lt = localStorage.getItem('yuki_gcash_transactions');
      if (lt) setTransactions(JSON.parse(lt));

      const la = localStorage.getItem('yuki_announcements');
      if (la) setAnnouncements(JSON.parse(la));

      const ltk = localStorage.getItem('yuki_help_tickets');
      if (ltk) setTickets(JSON.parse(ltk));

      const lq = localStorage.getItem('yuki_custom_questions');
      if (lq) setCustomQuestions(JSON.parse(lq));

      const lv = localStorage.getItem('yuki_custom_vignettes');
      if (lv) setCustomVignettes(JSON.parse(lv));
    } catch (e) {
      console.error('Error seeding fallback caches:', e);
    }

    // 2. Setup real-time listeners with explicit handles and error conversion
    const unsubscribeList: (() => void)[] = [];

    // --- USERS ---
    try {
      const unsubUsers = onSnapshot(collection(db, 'users'), (snapshot) => {
        const uObj: Record<string, any> = {};
        snapshot.forEach((d) => {
          uObj[d.id] = { id: d.id, ...d.data() };
        });
        setUsers(uObj);
        localStorage.setItem('yuki_db_users', JSON.stringify(uObj));
      }, (error) => {
        setIsSyncError(true);
        handleFirestoreError(error, OperationType.LIST, 'users');
      });
      unsubscribeList.push(unsubUsers);
    } catch (err) {
      setIsSyncError(true);
      console.warn('Failed users listener:', err);
    }

    // --- TRANSACTIONS ---
    try {
      const unsubTx = onSnapshot(collection(db, 'gcash_transactions'), (snapshot) => {
        const txArray: any[] = [];
        snapshot.forEach((d) => {
          txArray.push({ id: d.id, ...d.data() });
        });
        // Sort descending by creation date or ID prefix
        txArray.sort((a, b) => b.id.localeCompare(a.id));
        setTransactions(txArray);
        localStorage.setItem('yuki_gcash_transactions', JSON.stringify(txArray));
      }, (error) => {
        setIsSyncError(true);
        handleFirestoreError(error, OperationType.LIST, 'gcash_transactions');
      });
      unsubscribeList.push(unsubTx);
    } catch (err) {
      setIsSyncError(true);
      console.warn('Failed tx listener:', err);
    }

    // --- ANNOUNCEMENTS ---
    try {
      const unsubAnn = onSnapshot(collection(db, 'announcements'), (snapshot) => {
        const annArray: any[] = [];
        snapshot.forEach((d) => {
          annArray.push({ id: d.id, ...d.data() });
        });
        annArray.sort((a, b) => b.id.localeCompare(a.id));
        setAnnouncements(annArray);
        localStorage.setItem('yuki_announcements', JSON.stringify(annArray));
      }, (error) => {
        setIsSyncError(true);
        handleFirestoreError(error, OperationType.LIST, 'announcements');
      });
      unsubscribeList.push(unsubAnn);
    } catch (err) {
      setIsSyncError(true);
      console.warn('Failed announcements listener:', err);
    }

    // --- HELP TICKETS ---
    try {
      const unsubTk = onSnapshot(collection(db, 'help_tickets'), (snapshot) => {
        const itemArray: any[] = [];
        snapshot.forEach((d) => {
          itemArray.push({ id: d.id, ...d.data() });
        });
        itemArray.sort((a, b) => b.id.localeCompare(a.id));
        setTickets(itemArray);
        localStorage.setItem('yuki_help_tickets', JSON.stringify(itemArray));
      }, (error) => {
        setIsSyncError(true);
        handleFirestoreError(error, OperationType.LIST, 'help_tickets');
      });
      unsubscribeList.push(unsubTk);
    } catch (err) {
      setIsSyncError(true);
      console.warn('Failed tickets listener:', err);
    }

    // --- CUSTOM QUESTIONS ---
    try {
      const unsubQ = onSnapshot(collection(db, 'custom_questions'), (snapshot) => {
        const qArray: Question[] = [];
        snapshot.forEach((d) => {
          qArray.push({ id: d.id, ...d.data() } as Question);
        });
        setCustomQuestions(qArray);
        localStorage.setItem('yuki_custom_questions', JSON.stringify(qArray));
      }, (error) => {
        setIsSyncError(true);
        handleFirestoreError(error, OperationType.LIST, 'custom_questions');
      });
      unsubscribeList.push(unsubQ);
    } catch (err) {
      setIsSyncError(true);
      console.warn('Failed questions listener:', err);
    }

    // --- CUSTOM VIGNETTES ---
    try {
      const unsubV = onSnapshot(collection(db, 'custom_vignettes'), (snapshot) => {
        const vArray: CaseStudyVignette[] = [];
        snapshot.forEach((d) => {
          vArray.push({ id: d.id, ...d.data() } as CaseStudyVignette);
        });
        setCustomVignettes(vArray);
        localStorage.setItem('yuki_custom_vignettes', JSON.stringify(vArray));
      }, (error) => {
        setIsSyncError(true);
        handleFirestoreError(error, OperationType.LIST, 'custom_vignettes');
      });
      unsubscribeList.push(unsubV);
    } catch (err) {
      setIsSyncError(true);
      console.warn('Failed vignettes listener:', err);
    }

    setLoading(false);

    return () => {
      unsubscribeList.forEach((unsub) => unsub());
    };
  }, []);

  // --- ACTIONS ---

  const saveUser = async (email: string, userDetails: any) => {
    const key = email.toLowerCase().trim();
    const updatedUsers = { ...users, [key]: { ...userDetails, email } };
    setUsers(updatedUsers);
    localStorage.setItem('yuki_db_users', JSON.stringify(updatedUsers));

    try {
      await setDoc(doc(db, 'users', key), { ...userDetails, email });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${key}`);
    }
  };

  const addTransaction = async (tx: any) => {
    const next = [tx, ...transactions];
    setTransactions(next);
    localStorage.setItem('yuki_gcash_transactions', JSON.stringify(next));

    try {
      await setDoc(doc(db, 'gcash_transactions', tx.id), tx);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `gcash_transactions/${tx.id}`);
    }
  };

  const approveTransaction = async (txId: string) => {
    const tx = transactions.find((t) => t.id === txId);
    if (!tx) return;

    // 1. Update Transaction state
    const nextTxs = transactions.map((t) => {
      if (t.id === txId) return { ...t, status: 'approved' };
      return t;
    });
    setTransactions(nextTxs);
    localStorage.setItem('yuki_gcash_transactions', JSON.stringify(nextTxs));

    // 2. Elevate user suite access
    const userEmail = tx.email?.trim().toLowerCase();
    if (userEmail && users[userEmail]) {
      const updatedUsers = { ...users };
      updatedUsers[userEmail].suite = tx.chosenSuite || 'Lifetime Access (₱249)';
      setUsers(updatedUsers);
      localStorage.setItem('yuki_db_users', JSON.stringify(updatedUsers));

      try {
        await setDoc(doc(db, 'users', userEmail), {
          ...updatedUsers[userEmail]
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `users/${userEmail}`);
      }
    }

    // 3. Save tx state in Firestore
    try {
      await setDoc(doc(db, 'gcash_transactions', txId), { ...tx, status: 'approved' });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `gcash_transactions/${txId}`);
    }
  };

  const declineTransaction = async (txId: string) => {
    const tx = transactions.find((t) => t.id === txId);
    if (!tx) return;

    const nextTxs = transactions.map((t) => {
      if (t.id === txId) return { ...t, status: 'declined' };
      return t;
    });
    setTransactions(nextTxs);
    localStorage.setItem('yuki_gcash_transactions', JSON.stringify(nextTxs));

    try {
      await setDoc(doc(db, 'gcash_transactions', txId), { ...tx, status: 'declined' });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `gcash_transactions/${txId}`);
    }
  };

  const deleteTransaction = async (txId: string) => {
    const next = transactions.filter((t) => t.id !== txId);
    setTransactions(next);
    localStorage.setItem('yuki_gcash_transactions', JSON.stringify(next));

    try {
      await deleteDoc(doc(db, 'gcash_transactions', txId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `gcash_transactions/${txId}`);
    }
  };

  const addAnnouncement = async (ann: any) => {
    const next = [ann, ...announcements];
    setAnnouncements(next);
    localStorage.setItem('yuki_announcements', JSON.stringify(next));

    try {
      await setDoc(doc(db, 'announcements', ann.id), ann);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `announcements/${ann.id}`);
    }
  };

  const deleteAnnouncement = async (annId: string) => {
    const next = announcements.filter((a) => a.id !== annId);
    setAnnouncements(next);
    localStorage.setItem('yuki_announcements', JSON.stringify(next));

    try {
      await deleteDoc(doc(db, 'announcements', annId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `announcements/${annId}`);
    }
  };

  const addTicket = async (ticket: any) => {
    const next = [ticket, ...tickets];
    setTickets(next);
    localStorage.setItem('yuki_help_tickets', JSON.stringify(next));

    try {
      await setDoc(doc(db, 'help_tickets', ticket.id), ticket);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `help_tickets/${ticket.id}`);
    }
  };

  const respondToTicket = async (ticketId: string, response: string) => {
    const tk = tickets.find((t) => t.id === ticketId);
    if (!tk) return;

    const nextTk = tickets.map((t) => {
      if (t.id === ticketId) {
        return {
          ...t,
          status: 'addressed',
          response,
          addressedAt: new Date().toISOString()
        };
      }
      return t;
    });
    setTickets(nextTk);
    localStorage.setItem('yuki_help_tickets', JSON.stringify(nextTk));

    try {
      await setDoc(doc(db, 'help_tickets', ticketId), {
        ...tk,
        status: 'addressed',
        response,
        addressedAt: new Date().toISOString()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `help_tickets/${ticketId}`);
    }
  };

  const deleteTicket = async (ticketId: string) => {
    const next = tickets.filter((t) => t.id !== ticketId);
    setTickets(next);
    localStorage.setItem('yuki_help_tickets', JSON.stringify(next));

    try {
      await deleteDoc(doc(db, 'help_tickets', ticketId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `help_tickets/${ticketId}`);
    }
  };

  const addCustomQuestion = async (q: Question) => {
    const next = [...customQuestions, q];
    setCustomQuestions(next);
    localStorage.setItem('yuki_custom_questions', JSON.stringify(next));

    try {
      await setDoc(doc(db, 'custom_questions', q.id), q);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `custom_questions/${q.id}`);
    }
  };

  const addCustomVignette = async (v: CaseStudyVignette) => {
    const next = [...customVignettes, v];
    setCustomVignettes(next);
    localStorage.setItem('yuki_custom_vignettes', JSON.stringify(next));

    try {
      await setDoc(doc(db, 'custom_vignettes', v.id), v);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `custom_vignettes/${v.id}`);
    }
  };

  const clearAllAdminData = async () => {
    setCustomQuestions([]);
    setCustomVignettes([]);
    setTransactions([]);
    setAnnouncements([]);
    setTickets([]);

    localStorage.removeItem('yuki_custom_questions');
    localStorage.removeItem('yuki_custom_vignettes');
    localStorage.removeItem('yuki_gcash_transactions');
    localStorage.removeItem('yuki_announcements');
    localStorage.removeItem('yuki_help_tickets');

    try {
      const batch = writeBatch(db);
      // Delete questions in firestore
      const qs = await getDocs(collection(db, 'custom_questions'));
      qs.forEach((d) => batch.delete(d.ref));

      // Delete vignettes
      const vs = await getDocs(collection(db, 'custom_vignettes'));
      vs.forEach((d) => batch.delete(d.ref));

      // Delete transactions
      const txs = await getDocs(collection(db, 'gcash_transactions'));
      txs.forEach((d) => batch.delete(d.ref));

      // Delete announcements
      const anns = await getDocs(collection(db, 'announcements'));
      anns.forEach((d) => batch.delete(d.ref));

      // Delete tickets
      const tks = await getDocs(collection(db, 'help_tickets'));
      tks.forEach((d) => batch.delete(d.ref));

      await batch.commit();
    } catch (error) {
      console.error('Failed to clear firestore collections', error);
    }
  };

  return (
    <FirebaseSyncContext.Provider
      value={{
        users,
        transactions,
        announcements,
        tickets,
        customQuestions,
        customVignettes,
        loading,
        isSyncError,
        saveUser,
        addTransaction,
        approveTransaction,
        declineTransaction,
        deleteTransaction,
        addAnnouncement,
        deleteAnnouncement,
        addTicket,
        respondToTicket,
        deleteTicket,
        addCustomQuestion,
        addCustomVignette,
        clearAllAdminData
      }}
    >
      {children}
    </FirebaseSyncContext.Provider>
  );
}

export function useFirebaseSync() {
  const context = useContext(FirebaseSyncContext);
  if (context === undefined) {
    throw new Error('useFirebaseSync must be used within a FirebaseSyncProvider');
  }
  return context;
}

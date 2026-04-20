import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { SafeAreaView, ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { store } from './store';
import FriendList from './components/FriendList';
import AddFriendForm from './components/AddFriendForm';
import SplitBillForm from './components/SplitBillForm';
import {
  addFriend,
  clearSelectedFriend,
  selectFriend,
  setFriendsFromStorage,
  splitBill,
} from './features/friendsSlice';

const STORAGE_KEY = 'friends';

const AppContent = () => {
  const dispatch = useDispatch();
  const { friends, selectedFriendId } = useSelector(state => state.friendsState);
  const [showAddFriendForm, setShowAddFriendForm] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  const selectedFriend = friends.find(friend => friend.id === selectedFriendId) || null;

  useEffect(() => {
    const loadFriends = async () => {
      try {
        const storedData = await AsyncStorage.getItem(STORAGE_KEY);

        if (storedData) {
          const parsedFriends = JSON.parse(storedData);

          if (Array.isArray(parsedFriends)) {
            dispatch(setFriendsFromStorage(parsedFriends));
          }
        }
      } catch (error) {
        console.log('Load error:', error.message);
      } finally {
        setIsHydrated(true);
      }
    };

    loadFriends();
  }, [dispatch]);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    const saveFriends = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(friends));
      } catch (error) {
        console.log('Save error:', error.message);
      }
    };

    saveFriends();
  }, [friends, isHydrated]);

  const handleAddFriend = newFriend => {
    dispatch(addFriend(newFriend));
  };

  const handleSelectFriend = friendId => {
    dispatch(selectFriend(friendId));
    setShowAddFriendForm(false);
  };

  const handleSplitBill = payload => {
    dispatch(splitBill(payload));
  };

  const handleCancelSplit = () => {
    dispatch(clearSelectedFriend());
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Eat-n-Split</Text>

        <FriendList
          friends={friends}
          selectedFriendId={selectedFriendId}
          onSelectFriend={handleSelectFriend}
        />

        <Pressable
          style={styles.toggleButton}
          onPress={() => {
            setShowAddFriendForm(current => !current);
            dispatch(clearSelectedFriend());
          }}
        >
          <Text style={styles.toggleButtonText}>
            {showAddFriendForm ? 'Close Add Friend' : 'Add Friend'}
          </Text>
        </Pressable>

        {showAddFriendForm && (
          <AddFriendForm
            onAddFriend={handleAddFriend}
            onClose={() => setShowAddFriendForm(false)}
          />
        )}

        {selectedFriend && (
          <SplitBillForm
            selectedFriend={selectedFriend}
            onSplitBill={handleSplitBill}
            onCancel={handleCancelSplit}
          />
        )}
      </ScrollView>

      <StatusBar style="auto" />
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  content: {
    padding: 16,
    paddingBottom: 30,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 14,
    textAlign: 'center',
  },
  toggleButton: {
    marginTop: 14,
    backgroundColor: '#0284c7',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  toggleButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },
});

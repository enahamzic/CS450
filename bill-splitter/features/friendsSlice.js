import { createSlice } from '@reduxjs/toolkit';

export const initialFriends = [
  {
    id: 118836,
    name: 'Clark',
    image: 'https://i.pravatar.cc/48?u=118836',
    balance: -7,
  },
  {
    id: 933372,
    name: 'Sarah',
    image: 'https://i.pravatar.cc/48?u=933372',
    balance: 20,
  },
  {
    id: 499476,
    name: 'Anthony',
    image: 'https://i.pravatar.cc/48?u=499476',
    balance: 0,
  },
];

const friendsSlice = createSlice({
  name: 'friends',
  initialState: {
    friends: initialFriends,
    selectedFriendId: null,
  },
  reducers: {
    setFriendsFromStorage: (state, action) => {
      state.friends = action.payload;
    },
    addFriend: (state, action) => {
      state.friends.push(action.payload);
    },
    selectFriend: (state, action) => {
      const incomingId = action.payload;
      state.selectedFriendId = state.selectedFriendId === incomingId ? null : incomingId;
    },
    clearSelectedFriend: state => {
      state.selectedFriendId = null;
    },
    splitBill: (state, action) => {
      const { friendId, billValue, yourShareValue, whoIsPaying } = action.payload;
      const friend = state.friends.find(item => item.id === friendId);

      if (!friend) {
        return;
      }

      const friendShare = billValue - yourShareValue;

      if (whoIsPaying === 'you') {
        friend.balance = friend.balance + friendShare;
      } else {
        friend.balance = friend.balance - yourShareValue;
      }

      state.selectedFriendId = null;
    },
  },
});

export const {
  setFriendsFromStorage,
  addFriend,
  selectFriend,
  clearSelectedFriend,
  splitBill,
} = friendsSlice.actions;

export default friendsSlice.reducer;

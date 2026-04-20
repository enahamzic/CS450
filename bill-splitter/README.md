# Eat-n-Split (Week 05)

Simple Redux-based React Native app for splitting bills with friends.

## Features
- View friend list with name, image, and balance
- Add a friend (id from `Date.now()`, image from `pravatar`, balance `0`)
- Select a friend and split a bill
- Balance logic:
  - If **you pay**: `newBalance = currentBalance + (total - yourShare)`
  - If **friend pays**: `newBalance = currentBalance - yourShare`
- Persist friends with AsyncStorage

## Main Files
- `App.js`
- `store.js`
- `features/friendsSlice.js`
- `components/FriendList.js`
- `components/AddFriendForm.js`
- `components/SplitBillForm.js`

## Run
```zsh
cd /Users/enahamzic/Documents/projects/CS450/bill-splitter
npm install
npm start
```

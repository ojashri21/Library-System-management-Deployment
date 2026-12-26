import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const borrowSlice = createSlice({
    name: "borrow",

    initialState: {
        loading: false,
        error: null,
        message: null,
        userBorrowedBooks: [],
        allBorrowedBooks: [],
    },

    reducers: {
        // FETCH USER BORROWED BOOKS

        fetchUserBorrowedBooksRequest(state) {
            state.loading = true;
            state.error = null;
            state.message = null;
        },

        fetchUserBorrowedBooksSuccess(state, action) {
            state.loading = false;
            state.userBorrowedBooks = action.payload;
        },

        fetchUserBorrowedBooksFailed(state, action) {
            state.loading = false;
            state.error = action.payload;
            state.message = null;
        },

        // RECORD BORROW BOOK

        recordBorrowBookRequest(state) {
            state.loading = true;
            state.error = null;
            state.message = null;
        },

        recordBorrowBookSuccess(state, action) {
            state.loading = false;
            state.message = action.payload;
        },

        recordBorrowBookFailed(state, action) {
            state.loading = false;
            state.error = action.payload;
            state.message = null;
        },

        // RETURN BORROWED BOOK

        returnBorrowedBookRequest(state) {
            state.loading = true;
            state.error = null;
            state.message = null;
        },

        returnBorrowedBookSuccess(state, action) {
            state.loading = false;
            state.message = action.payload;
        },

        returnBorrowedBookFailed(state, action) {
            state.loading = false;
            state.error = action.payload;
            state.message = null;
        },

        // FETCH ALL BORROWED BOOKS (ADMIN)

        fetchAllBorrowedBooksRequest(state) {
            state.loading = true;
            state.error = null;
            state.message = null;
        },

        fetchAllBorrowedBooksSuccess(state, action) {
            state.loading = false;
            state.allBorrowedBooks = action.payload;
        },

        fetchAllBorrowedBooksFailed(state, action) {
            state.loading = false;
            state.error = action.payload;
            state.message = null;
        },

        // RESET BORROW SLICE

        resetBorrowSlice(state) {
            state.loading = false;
            state.error = null;
            state.message = null;
        },
    },
});


// 1. FETCH USER BORROWED BOOKS

export const fetchUserBorrowedBooks = () => async (dispatch) => {
    dispatch(borrowSlice.actions.fetchUserBorrowedBooksRequest());

    await axios
        .get("https://library-system-management-deployment.onrender.com/api/v1/borrow/my-borrowed-books", {
            withCredentials: true,
        })
        .then((res) => {
            dispatch(
                borrowSlice.actions.fetchUserBorrowedBooksSuccess(
                    res.data.borrowedBooks
                )
            );
        })
        .catch((err) => {
            dispatch(
                borrowSlice.actions.fetchUserBorrowedBooksFailed(
                    err.response?.data?.message || "Failed to fetch borrowed books"
                )
            );
        });
};


// 2. FETCH ALL BORROWED BOOKS (ADMIN)

export const fetchAllBorrowedBooks = () => async (dispatch) => {
    dispatch(borrowSlice.actions.fetchAllBorrowedBooksRequest());

    await axios
        .get("https://library-system-management-deployment.onrender.com/api/v1/borrow/borrowed-books-by-users", {
            withCredentials: true,
        })
        .then((res) => {
            dispatch(
                borrowSlice.actions.fetchAllBorrowedBooksSuccess(
                    res.data.borrowedBooks
                )
            );
        })
        .catch((err) => {
            dispatch(
                borrowSlice.actions.fetchAllBorrowedBooksFailed(
                    err.response?.data?.message || "Failed to fetch all borrowed books"
                )
            );
        });
};


// 3. RECORD BORROW BOOK (ADMIN)

export const recordBorrowBook = (email, id) => async (dispatch) => {
    dispatch(borrowSlice.actions.recordBorrowBookRequest());

    await axios
        .post(
            `https://library-system-management-deployment.onrender.com/api/v1/borrow/record-borrow-book/${id}`,
            {email},
            {
                withCredentials: true,
            }
        )
        .then((res) => {
            dispatch(
                borrowSlice.actions.recordBorrowBookSuccess(res.data.message)
            );
        })
        .catch((err) => {
            dispatch(
                borrowSlice.actions.recordBorrowBookFailed(
                    err.response?.data?.message || "Failed to record borrowed book"
                )
            );
        });
};


// 4. RETURN BORROWED BOOK (ADMIN)

export const returnBorrowedBook = (email, id) => async (dispatch) => {
    dispatch(borrowSlice.actions.returnBorrowedBookRequest());

    await axios
        .put(
            `https://library-system-management-deployment.onrender.com/api/v1/borrow/return-borrowed-book/${id}`,
            {email},
            {
                withCredentials: true,
            }
        )
        .then((res) => {
            dispatch(
                borrowSlice.actions.returnBorrowedBookSuccess(res.data.message)
            );
        })
        .catch((err) => {
            dispatch(
                borrowSlice.actions.returnBorrowedBookFailed(
                    err.response?.data?.message || "Failed to return borrowed book"
                )
            );
        });
};

export const resetBorrowSlice = () => (dispatch) => {
    dispatch(borrowSlice.actions.resetBorrowSlice());
};


export default borrowSlice.reducer;
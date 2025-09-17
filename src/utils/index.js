// utils/indexe.js
export const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
};

export const formatResponse = (status, message, data = null) => {
    return {
        status,
        message,
        data,
    };
};
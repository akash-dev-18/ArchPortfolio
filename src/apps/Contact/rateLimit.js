export const checkRateLimit = () => {
    const lastSubmission = localStorage.getItem('lastContactSubmission');
    if (lastSubmission) {
        const timeDiff = Date.now() - parseInt(lastSubmission);
        if (timeDiff < 60000) { // 1 minute limit
            return { allowed: false, error: 'Rate limit exceeded. Please wait a minute.' };
        }
    }
    return { allowed: true };
};

export const recordSubmission = () => {
    localStorage.setItem('lastContactSubmission', Date.now().toString());
};

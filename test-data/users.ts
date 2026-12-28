const getRequiredEnv = (key: string): string => {
    const value = process.env[key];

    if (!value) {
        throw new Error(`Missing environment variable: ${key}`);
    }

    return value;
};

export const users = {
    standard: {
        username: getRequiredEnv('STANDARD_USER'),
        password: getRequiredEnv('SAUCE_PASSWORD'),
    },

    lockedOut: {
        username: getRequiredEnv('LOCKED_OUT_USER'),
        password: getRequiredEnv('SAUCE_PASSWORD'),
    },

    problem: {
        username: getRequiredEnv('PROBLEM_USER'),
        password: getRequiredEnv('SAUCE_PASSWORD'),
    },

    performanceGlitch: {
        username: getRequiredEnv('PERFORMANCE_GLITCH_USER'),
        password: getRequiredEnv('SAUCE_PASSWORD'),
    },
};

export const checkoutDetails = {
    firstName: 'Amit',
    lastName: 'QA',
    postalCode: '141001',
};
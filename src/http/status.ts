const MESSAGE_MAP: Record<number, string> = {
    400: 'Bad request',
    401: 'Unauthorized, please sign in again.',
    403: 'Forbidden',
    404: 'Request URL not found',
    408: 'Request timeout',
    500: 'Internal server error',
    501: 'Service not implemented',
    502: 'Bad gateway',
    503: 'Service unavailable',
    504: 'Gateway timeout',
    505: 'HTTP version not supported'
};

export const getMessageInfo = (status: number | string): string => {
    if (typeof status === 'number') {
        return MESSAGE_MAP[status] ?? `Connection error ${status}`;
    }

    return `Connection error ${status}`;
};

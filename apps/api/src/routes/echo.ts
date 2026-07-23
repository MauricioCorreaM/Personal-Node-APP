import express from 'express';

const echoRoute = express.Router();

echoRoute.post('/echo', (request, response) => {
  const { body } = request;
  if ( body === null || body === undefined || typeof body !== "object" || Array.isArray(body)) {
    return response.status(400).json({
      status: 'error',
      message: 'Invalid request body. Please provide a valid JSON object with a "message" property.',
    });
  }

  const { message } = body as { message: unknown };

  if (typeof message !== 'string') {
    return response.status(400).json({
      status: 'error',
      message: 'Invalid message type. The "message" property must be a string.',
    });
  }

  const normalizedMessage = message.trim();

  if (normalizedMessage.length === 0) {
    return response.status(400).json({
      status: 'error',
      message: 'Invalid message. The "message" property cannot be empty or whitespace.',
    });
  }

  if (normalizedMessage.length > 200) {
    return response.status(400).json({
      status: 'error',
      message: 'Invalid message. The "message" property cannot exceed 200 characters.',
    });
  }

  response.status(200).json({
    status: 'ok',
    message: normalizedMessage,
  });
});

export default echoRoute;
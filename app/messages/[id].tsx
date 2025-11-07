
import React, { useState, useCallback, useEffect } from 'react';
import { GiftedChat } from 'react-native-gifted-chat';
import { useLocalSearchParams } from 'expo-router';
import io from 'socket.io-client';

const socket = io('http://localhost:3000'); // Make sure your server is running

export default function Chat() {
  const { id } = useLocalSearchParams();
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // This is where you would fetch the chat history for the conversation with `id`
    setMessages([
      {
        _id: 1,
        text: 'Hello developer',
        createdAt: new Date(),
        user: {
          _id: 2,
          name: 'React Native',
          avatar: 'https://placeimg.com/140/140/any',
        },
      },
    ]);

    socket.on('chat message', (msg) => {
      setMessages((previousMessages) =>
        GiftedChat.append(previousMessages, msg)
      );
    });

    return () => {
      socket.off('chat message');
    };
  }, []);

  const onSend = useCallback((messages = []) => {
    socket.emit('chat message', messages[0]);
    setMessages((previousMessages) =>
      GiftedChat.append(previousMessages, messages)
    );
  }, []);

  return (
    <GiftedChat
      messages={messages}
      onSend={(messages) => onSend(messages)}
      user={{
        _id: 1,
      }}
    />
  );
}

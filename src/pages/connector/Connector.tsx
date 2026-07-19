import { useEffect, useRef, useState } from 'react';
import io, { Socket } from 'socket.io-client';
import { useTranslation } from 'react-i18next';

interface Message {
  id: string;
  text: string;
  sender: string;
  timestamp: Date;
}

export default function Connector() {
  const { t } = useTranslation();
  const [myUuid] = useState(() => crypto.randomUUID());
  const [remoteUuid, setRemoteUuid] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageInput, setMessageInput] = useState('');
  const [socket, setSocket] = useState<typeof Socket | null>(null);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);

  // Initialize WebSocket connection
  useEffect(() => {
    const newSocket = io(""); 
    setSocket(newSocket);

    newSocket.on('connect', () => {
      console.log('Connected to signaling server');
      newSocket.emit('register', myUuid);
    });

    newSocket.on('offer', async (data: { from: string; offer: RTCSessionDescriptionInit }) => {
      await handleReceiveOffer(data.offer, data.from);
    });

    newSocket.on('answer', async (data: { answer: RTCSessionDescriptionInit }) => {
      await handleReceiveAnswer(data.answer);
    });

    newSocket.on('ice-candidate', async (data: { candidate: RTCIceCandidateInit }) => {
      await handleReceiveIceCandidate(data.candidate);
    });

    newSocket.on('message', (data: { from: string; text: string }) => {
      addMessage(data.text, data.from);
    });

    return () => {
      newSocket.close();
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach(track => track.stop());
      }
      if (peerConnectionRef.current) {
        peerConnectionRef.current.close();
      }
    };
  }, [myUuid]);

  const createPeerConnection = () => {
    const configuration: RTCConfiguration = {
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' }
      ]
    };

    const pc = new RTCPeerConnection(configuration);

    pc.onicecandidate = (event) => {
      if (event.candidate && socket && remoteUuid) {
        socket.emit('ice-candidate', {
          to: remoteUuid,
          candidate: event.candidate
        });
      }
    };

    pc.ontrack = (event) => {
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = event.streams[0];
      }
    };

    return pc;
  };

  const startLocalVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });

      localStreamRef.current = stream;
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }

      return stream;
    } catch (error) {
      console.error('Error accessing media devices:', error);
      alert(t('connector.cameraPermissionError'));
      return null;
    }
  };

  const handleConnect = async () => {
    if (!remoteUuid || !socket) {
      alert(t('connector.enterValidUuid'));
      return;
    }

    const stream = await startLocalVideo();
    if (!stream) return;

    const pc = createPeerConnection();
    peerConnectionRef.current = pc;

    // Add local stream tracks to peer connection
    stream.getTracks().forEach(track => {
      pc.addTrack(track, stream);
    });

    // Create and send offer
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);

    socket.emit('offer', {
      to: remoteUuid,
      from: myUuid,
      offer: offer
    });

    setIsConnected(true);
  };

  const handleReceiveOffer = async (offer: RTCSessionDescriptionInit, from: string) => {
    const stream = await startLocalVideo();
    if (!stream) return;

    const pc = createPeerConnection();
    peerConnectionRef.current = pc;

    stream.getTracks().forEach(track => {
      pc.addTrack(track, stream);
    });

    await pc.setRemoteDescription(new RTCSessionDescription(offer));

    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);

    if (socket) {
      socket.emit('answer', {
        to: from,
        answer: answer
      });
    }

    setRemoteUuid(from);
    setIsConnected(true);
  };

  const handleReceiveAnswer = async (answer: RTCSessionDescriptionInit) => {
    if (peerConnectionRef.current) {
      await peerConnectionRef.current.setRemoteDescription(new RTCSessionDescription(answer));
    }
  };

  const handleReceiveIceCandidate = async (candidate: RTCIceCandidateInit) => {
    if (peerConnectionRef.current) {
      await peerConnectionRef.current.addIceCandidate(new RTCIceCandidate(candidate));
    }
  };

  const addMessage = (text: string, sender: string) => {
    const newMessage: Message = {
      id: crypto.randomUUID(),
      text,
      sender,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSendMessage = () => {
    if (!messageInput.trim() || !socket || !remoteUuid) return;

    socket.emit('message', {
      to: remoteUuid,
      from: myUuid,
      text: messageInput
    });

    addMessage(messageInput, 'You');
    setMessageInput('');
  };

  const handleDisconnect = () => {
    if (peerConnectionRef.current) {
      peerConnectionRef.current.close();
      peerConnectionRef.current = null;
    }

    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(track => track.stop());
      localStreamRef.current = null;
    }

    if (localVideoRef.current) {
      localVideoRef.current.srcObject = null;
    }

    if (remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = null;
    }

    setIsConnected(false);
    setRemoteUuid('');
    setMessages([]);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>{t('connector.title')}</h1>

      {/* UUID Section */}
      <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
        <div style={{ marginBottom: '10px' }}>
          <strong>{t('connector.yourIdentifier')}:</strong> 
          <code style={{ marginLeft: '10px', padding: '5px', backgroundColor: '#fff', borderRadius: '4px' }}>
            {myUuid}
          </code>
        </div>
        <div>
          <input
            type="text"
            placeholder={t('connector.remoteUuidPlaceholder')}
            value={remoteUuid}
            onChange={(e) => setRemoteUuid(e.target.value)}
            disabled={isConnected}
            style={{ padding: '8px', width: '400px', marginRight: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          {!isConnected ? (
            <button onClick={handleConnect} style={{ padding: '10px 20px', backgroundColor: '#007BFF', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              {t('connector.connect')}
            </button>
          ) : (
            <button onClick={handleDisconnect} style={{ padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              {t('connector.disconnect')}
            </button>
          )}
        </div>
      </div>

      {/* Video Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div>
          <h3>{t('connector.yourVideo')}</h3>
          <video
            ref={localVideoRef}
            autoPlay
            muted
            playsInline
            style={{ width: '100%', backgroundColor: '#000', borderRadius: '8px' }}
          />
        </div>
        <div>
          <h3>{t('connector.remoteVideo')}</h3>
          <video
            ref={remoteVideoRef}
            autoPlay
            playsInline
            style={{ width: '100%', backgroundColor: '#000', borderRadius: '8px' }}
          />
        </div>
      </div>

      {/* Chat Section */}
      <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '15px' }}>
        <h3>{t('connector.messages')}</h3>
        <div style={{ 
          height: '300px', 
          overflowY: 'auto', 
          marginBottom: '10px', 
          padding: '10px', 
          backgroundColor: '#f9f9f9',
          borderRadius: '4px'
        }}>
          {messages.map(msg => (
            <div key={msg.id} style={{ marginBottom: '10px' }}>
              <strong>{msg.sender}:</strong> {msg.text}
              <div style={{ fontSize: '0.8em', color: '#666' }}>
                {msg.timestamp.toLocaleTimeString()}
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder={t('connector.typeMessage')}
            disabled={!isConnected}
            style={{ flex: 1, padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          <button 
            onClick={handleSendMessage} 
            disabled={!isConnected}
            style={{ padding: '10px 20px', backgroundColor: isConnected ? '#007BFF' : '#ccc', color: 'white', border: 'none', borderRadius: '4px', cursor: isConnected ? 'pointer' : 'not-allowed' }}
          >
            {t('connector.send')}
          </button>
        </div>
      </div>
    </div>
  );
}
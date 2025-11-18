import { Platform } from "react-native";

// Lazy load WebRTC to avoid initialization errors on web
let mediaDevices: any;
let RTCPeerConnection: any;
let RTCIceCandidate: any;
let RTCSessionDescription: any;
let io: any;

// Define a type for MediaStream that works across platforms
export type WebRTCMediaStream = any;

// Only import WebRTC on native platforms
if (Platform.OS !== "web") {
  try {
    const webrtc = require("react-native-webrtc");
    mediaDevices = webrtc.mediaDevices;
    RTCPeerConnection = webrtc.RTCPeerConnection;
    RTCIceCandidate = webrtc.RTCIceCandidate;
    RTCSessionDescription = webrtc.RTCSessionDescription;

    const socketIO = require("socket.io-client");
    io = socketIO.io;
  } catch (error) {
    console.warn("WebRTC not available:", error);
  }
}

// Configuration for STUN/TURN servers
const configuration = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" },
  ],
};

export class WebRTCService {
  private peerConnection: any = null;
  private socket: any = null;
  private localStream: WebRTCMediaStream | null = null;
  private remoteStream: WebRTCMediaStream | null = null;
  private roomId: string | null = null;
  private isHost: boolean = false;

  // Callbacks
  public onLocalStream?: (stream: WebRTCMediaStream) => void;
  public onRemoteStream?: (stream: WebRTCMediaStream) => void;
  public onConnectionStateChange?: (state: string) => void;
  public onError?: (error: Error) => void;

  constructor(signalingServerUrl?: string) {
    // For now, we'll use a mock signaling - in production, you'd connect to a real server
    // this.socket = io(signalingServerUrl || "http://localhost:3000");
  }

  async initialize() {
    try {
      // Request camera and microphone permissions
      const stream = await mediaDevices.getUserMedia({
        audio: true,
        video: {
          width: 640,
          height: 480,
          frameRate: 30,
          facingMode: "user",
        },
      });

      this.localStream = stream;
      if (this.onLocalStream) {
        this.onLocalStream(stream);
      }

      return stream;
    } catch (error) {
      if (this.onError) {
        this.onError(error as Error);
      }
      throw error;
    }
  }

  async createPeerConnection() {
    this.peerConnection = new RTCPeerConnection(configuration);

    // Add local stream tracks to peer connection
    if (this.localStream) {
      this.localStream.getTracks().forEach((track: any) => {
        this.peerConnection?.addTrack(track, this.localStream!);
      });
    }

    // Handle remote stream
    (this.peerConnection as any).ontrack = (event: any) => {
      if (event.streams && event.streams[0]) {
        this.remoteStream = event.streams[0];
        if (this.onRemoteStream) {
          this.onRemoteStream(event.streams[0]);
        }
      }
    };

    // Handle ICE candidates
    (this.peerConnection as any).onicecandidate = (event: any) => {
      if (event.candidate && this.socket && this.roomId) {
        this.socket.emit("ice-candidate", {
          roomId: this.roomId,
          candidate: event.candidate,
        });
      }
    };

    // Handle connection state changes
    (this.peerConnection as any).onconnectionstatechange = () => {
      if (this.peerConnection && this.onConnectionStateChange) {
        this.onConnectionStateChange((this.peerConnection as any).connectionState);
      }
    };

    return this.peerConnection;
  }

  async startCall(roomId: string, isHost: boolean = true) {
    this.roomId = roomId;
    this.isHost = isHost;

    await this.initialize();
    await this.createPeerConnection();

    if (isHost) {
      // Host creates offer
      const offer = await this.peerConnection!.createOffer({
        offerToReceiveAudio: true,
        offerToReceiveVideo: true,
      });
      await this.peerConnection!.setLocalDescription(offer);

      // In production, send this offer through signaling server
      // this.socket?.emit("offer", { roomId, offer });
    }

    // Setup signaling listeners
    this.setupSignalingListeners();
  }

  async joinCall(roomId: string) {
    await this.startCall(roomId, false);
  }

  private setupSignalingListeners() {
    if (!this.socket) return;

    this.socket.on("offer", async (data: any) => {
      if (!this.peerConnection) return;

      await this.peerConnection.setRemoteDescription(new RTCSessionDescription(data.offer));
      const answer = await this.peerConnection.createAnswer();
      await this.peerConnection.setLocalDescription(answer);

      this.socket?.emit("answer", {
        roomId: this.roomId,
        answer,
      });
    });

    this.socket.on("answer", async (data: any) => {
      if (!this.peerConnection) return;
      await this.peerConnection.setRemoteDescription(new RTCSessionDescription(data.answer));
    });

    this.socket.on("ice-candidate", async (data: any) => {
      if (!this.peerConnection) return;
      await this.peerConnection.addIceCandidate(new RTCIceCandidate(data.candidate));
    });
  }

  toggleMicrophone() {
    if (this.localStream) {
      const audioTrack = this.localStream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        return audioTrack.enabled;
      }
    }
    return false;
  }

  toggleCamera() {
    if (this.localStream) {
      const videoTrack = this.localStream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        return videoTrack.enabled;
      }
    }
    return false;
  }

  switchCamera() {
    if (this.localStream) {
      const videoTrack = this.localStream.getVideoTracks()[0];
      if (videoTrack) {
        // @ts-ignore - _switchCamera is available on the track
        videoTrack._switchCamera();
      }
    }
  }

  async endCall() {
    // Stop all tracks
    if (this.localStream) {
      this.localStream.getTracks().forEach((track: any) => track.stop());
      this.localStream = null;
    }

    // Close peer connection
    if (this.peerConnection) {
      this.peerConnection.close();
      this.peerConnection = null;
    }

    // Disconnect socket
    if (this.socket) {
      this.socket.emit("leave-room", { roomId: this.roomId });
      this.socket.disconnect();
      this.socket = null;
    }

    this.roomId = null;
    this.remoteStream = null;
  }

  getLocalStream() {
    return this.localStream;
  }

  getRemoteStream() {
    return this.remoteStream;
  }
}

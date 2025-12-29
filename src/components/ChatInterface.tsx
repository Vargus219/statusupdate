import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Brain } from 'lucide-react';
import type {
  Episode,
  StoryNode,
  MessageNode,
  SystemNode,
  ImageNode,
  ChoiceNode,
  Choice,
  Impact,
} from '../types';
import { playClick, playSent, playReceived, playNotification } from '../utils/sounds';
import { formatImageUrl } from '../utils/imageUtils';

interface ChatInterfaceProps {
  episode: Episode;
  onEpisodeEnd: (finalArchetype?: string) => void;
  onBack: () => void;
  onStatsUpdate: (impact: Impact) => void;
}

interface DisplayedMessage {
  id: string;
  type: 'message' | 'system' | 'image';
  content: string;
  sender?: string;
  isPlayer?: boolean;
  imageUrl?: string;
  caption?: string;
}

/**
 * ChatInterface - The engine of the game
 * Processes a "linked-list" style story graph with delays for typing indicators,
 * system notifications, and message bubbles
 */
const ChatInterface: React.FC<ChatInterfaceProps> = ({
  episode,
  onEpisodeEnd,
  onBack,
  onStatsUpdate,
}) => {
  const [currentNodeId, setCurrentNodeId] = useState<string>(episode.startNodeId);
  const [displayedMessages, setDisplayedMessages] = useState<DisplayedMessage[]>([]);
  const [currentChoices, setCurrentChoices] = useState<Choice[] | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedInnerThought, setSelectedInnerThought] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages appear
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [displayedMessages, isTyping]);

  // Process story nodes
  useEffect(() => {
    if (isProcessing) return;

    const currentNode = episode.nodes[currentNodeId];
    if (!currentNode) return;

    processNode(currentNode);
  }, [currentNodeId]);

  const processNode = async (node: StoryNode) => {
    setIsProcessing(true);

    switch (node.type) {
      case 'message':
        await processMessageNode(node as MessageNode);
        break;
      case 'system':
        await processSystemNode(node as SystemNode);
        break;
      case 'image':
        await processImageNode(node as ImageNode);
        break;
      case 'choice':
        processChoiceNode(node as ChoiceNode);
        break;
      case 'end':
        onEpisodeEnd(node.finalArchetype);
        break;
    }

    setIsProcessing(false);
  };

  const processMessageNode = async (node: MessageNode) => {
    // Show typing indicator for NPC messages
    if (!node.isPlayer) {
      setIsTyping(true);
      await sleep(node.delay || 1000);
      setIsTyping(false);
      playReceived();
    } else {
      playSent();
    }

    // Add message to display
    setDisplayedMessages((prev) => [
      ...prev,
      {
        id: node.id,
        type: 'message',
        content: node.text,
        sender: node.sender,
        isPlayer: node.isPlayer,
      },
    ]);

    // Auto-advance to next node
    await sleep(500);
    setCurrentNodeId(node.next);
  };

  const processSystemNode = async (node: SystemNode) => {
    await sleep(node.delay || 800);
    playNotification();

    setDisplayedMessages((prev) => [
      ...prev,
      {
        id: node.id,
        type: 'system',
        content: node.text,
      },
    ]);

    await sleep(500);
    setCurrentNodeId(node.next);
  };

  const processImageNode = async (node: ImageNode) => {
    await sleep(node.delay || 1000);
    playReceived();

    setDisplayedMessages((prev) => [
      ...prev,
      {
        id: node.id,
        type: 'image',
        content: '',
        imageUrl: node.url,
        caption: node.caption,
        sender: node.sender,
      },
    ]);

    await sleep(500);
    setCurrentNodeId(node.next);
  };

  const processChoiceNode = (node: ChoiceNode) => {
    setCurrentChoices(node.choices);
    setIsProcessing(false); // Allow user interaction
  };

  const handleChoiceSelect = (choice: Choice) => {
    playClick();

    // Apply stat impact if present
    if (choice.impact) {
      onStatsUpdate(choice.impact);
    }

    // Add player's choice as a message
    setDisplayedMessages((prev) => [
      ...prev,
      {
        id: `choice-${Date.now()}`,
        type: 'message',
        content: choice.text,
        sender: 'You',
        isPlayer: true,
      },
    ]);

    // Clear choices and advance to next node
    setCurrentChoices(null);
    setSelectedInnerThought(null);
    setCurrentNodeId(choice.next);
  };

  const handleInnerThoughtClick = (choiceIndex: number) => {
    playClick();
    const thoughtId = `thought-${choiceIndex}`;
    setSelectedInnerThought(selectedInnerThought === thoughtId ? null : thoughtId);
  };

  const handleBack = () => {
    playClick();
    onBack();
  };

  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 shadow-md flex items-center space-x-3">
        <button
          onClick={handleBack}
          className="hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="font-bold text-lg">{episode.title}</h2>
          <p className="text-xs text-blue-100">{episode.description}</p>
        </div>
      </div>

      {/* Messages Container */}
      <div
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50"
      >
        {displayedMessages.map((msg, index) => (
          <div key={`${msg.id}-${index}`}>
            {msg.type === 'system' ? (
              <div className="flex justify-center">
                <div className="bg-gray-300 text-gray-700 text-xs italic px-4 py-2 rounded-full max-w-xs text-center">
                  {msg.content}
                </div>
              </div>
            ) : msg.type === 'image' ? (
              <div className={`flex ${msg.sender === 'You' ? 'justify-end' : 'justify-start'}`}>
                <div className="max-w-xs">
                  {msg.sender && msg.sender !== 'You' && (
                    <p className="text-xs text-gray-500 mb-1 ml-2">{msg.sender}</p>
                  )}
                  <div className="bg-white rounded-2xl overflow-hidden shadow-md">
                    <img
                      src={formatImageUrl(msg.imageUrl || '')}
                      alt={msg.caption || 'Image'}
                      className="w-full h-auto"
                    />
                    {msg.caption && (
                      <div className="p-2 text-sm text-gray-700">{msg.caption}</div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className={`flex ${msg.isPlayer ? 'justify-end' : 'justify-start'}`}>
                <div className="max-w-xs">
                  {msg.sender && msg.sender !== 'You' && (
                    <p className="text-xs text-gray-500 mb-1 ml-2">{msg.sender}</p>
                  )}
                  <div
                    className={`rounded-2xl px-4 py-2 shadow-sm ${
                      msg.isPlayer
                        ? 'bg-blue-500 text-white rounded-br-sm'
                        : 'bg-white text-gray-800 rounded-bl-sm'
                    }`}
                  >
                    <p className="text-sm">{msg.content}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Choice Interface */}
      {currentChoices && (
        <div className="border-t border-gray-200 bg-white p-4 space-y-3">
          <p className="text-sm font-semibold text-gray-700 mb-2">How do you respond?</p>
          {currentChoices.map((choice, index) => (
            <div key={index}>
              <button
                onClick={() => handleChoiceSelect(choice)}
                className="w-full text-left bg-gradient-to-r from-blue-50 to-purple-50 hover:from-blue-100 hover:to-purple-100 border-2 border-blue-200 rounded-xl p-3 transition-all shadow-sm hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-800">{choice.text}</span>
                  {choice.innerThought && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleInnerThoughtClick(index);
                      }}
                      className="ml-2 bg-purple-500 text-white rounded-full p-1 hover:bg-purple-600 transition-colors"
                    >
                      <Brain className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </button>

              {/* Inner Thought Expansion */}
              {choice.innerThought && selectedInnerThought === `thought-${index}` && (
                <div className="mt-2 ml-4 bg-purple-100 border-l-4 border-purple-500 rounded-r-lg p-3">
                  <p className="text-xs font-semibold text-purple-800 mb-1">Inner Thought:</p>
                  <p className="text-sm text-purple-900 italic">"{choice.innerThought.text}"</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ChatInterface;

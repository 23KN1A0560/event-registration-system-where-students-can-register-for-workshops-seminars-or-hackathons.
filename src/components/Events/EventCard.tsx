import React from 'react';
import { Calendar, Clock, MapPin, Users, DollarSign, User, AlertTriangle, CheckCircle } from 'lucide-react';
import { Event } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { useEvents } from '../../contexts/EventContext';

interface EventCardProps {
  event: Event;
  onRegister: (event: Event) => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onRegister }) => {
  const { user } = useAuth();
  const { isUserRegistered } = useEvents();

  const isRegistered = user ? isUserRegistered(event.id, user.id) : false;
  const isFull = event.registered >= event.capacity;
  const spotsLeft = event.capacity - event.registered;

  const getEventTypeStyles = () => {
    switch (event.type) {
      case 'workshop':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'seminar':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'hackathon':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group">
      <div className="relative h-48">
        <img
          src={event.imageUrl}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getEventTypeStyles()}`}>
            {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
          </span>
        </div>
        {event.price > 0 && (
          <div className="absolute top-3 right-3 bg-white bg-opacity-90 backdrop-blur-sm px-2 py-1 rounded-full">
            <span className="flex items-center text-sm font-medium text-gray-900">
              <DollarSign className="h-3 w-3 mr-1" />
              {event.price}
            </span>
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
            {event.title}
          </h3>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {event.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="h-4 w-4 mr-2 text-gray-400" />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="h-4 w-4 mr-2 text-gray-400" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-2 text-gray-400" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <User className="h-4 w-4 mr-2 text-gray-400" />
            <span>Instructor: {event.instructor}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center text-sm">
            <Users className="h-4 w-4 mr-2 text-gray-400" />
            <span className="text-gray-600">
              {event.registered} / {event.capacity} registered
            </span>
          </div>
          
          {spotsLeft <= 5 && spotsLeft > 0 && (
            <div className="flex items-center text-sm text-orange-600">
              <AlertTriangle className="h-4 w-4 mr-1" />
              <span>{spotsLeft} spots left</span>
            </div>
          )}
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${
              isFull ? 'bg-red-500' : spotsLeft <= 5 ? 'bg-orange-500' : 'bg-green-500'
            }`}
            style={{ width: `${(event.registered / event.capacity) * 100}%` }}
          />
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {event.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700"
            >
              {tag}
            </span>
          ))}
        </div>

        {isRegistered ? (
          <div className="flex items-center justify-center py-2 px-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
            <CheckCircle className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">Registered</span>
          </div>
        ) : (
          <button
            onClick={() => onRegister(event)}
            disabled={isFull}
            className={`w-full py-2 px-4 rounded-lg font-medium text-sm transition-colors ${
              isFull
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
            }`}
          >
            {isFull ? 'Event Full - Join Waitlist' : 'Register Now'}
          </button>
        )}
      </div>
    </div>
  );
};

export default EventCard;
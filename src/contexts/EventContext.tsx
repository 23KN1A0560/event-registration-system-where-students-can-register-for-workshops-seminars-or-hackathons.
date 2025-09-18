import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Event, Registration } from '../types';
import { mockEvents, mockRegistrations } from '../data/mockData';

interface EventContextType {
  events: Event[];
  registrations: Registration[];
  registerForEvent: (eventId: string, userId: string, userName: string, userEmail: string) => Promise<boolean>;
  getEventRegistrations: (eventId: string) => Registration[];
  getUserRegistrations: (userId: string) => Registration[];
  isUserRegistered: (eventId: string, userId: string) => boolean;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

export const useEvents = (): EventContextType => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvents must be used within an EventProvider');
  }
  return context;
};

interface EventProviderProps {
  children: ReactNode;
}

export const EventProvider: React.FC<EventProviderProps> = ({ children }) => {
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [registrations, setRegistrations] = useState<Registration[]>(mockRegistrations);

  const registerForEvent = async (
    eventId: string,
    userId: string,
    userName: string,
    userEmail: string
  ): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    const event = events.find(e => e.id === eventId);
    if (!event) return false;

    const existingRegistration = registrations.find(
      r => r.eventId === eventId && r.userId === userId
    );
    if (existingRegistration) return false;

    const newRegistration: Registration = {
      id: Date.now().toString(),
      eventId,
      userId,
      userName,
      userEmail,
      registeredAt: new Date().toISOString(),
      status: event.registered >= event.capacity ? 'waitlist' : 'confirmed',
    };

    setRegistrations(prev => [...prev, newRegistration]);
    
    // Update event registered count
    setEvents(prev => prev.map(e => 
      e.id === eventId 
        ? { ...e, registered: e.registered + 1 }
        : e
    ));

    return true;
  };

  const getEventRegistrations = (eventId: string): Registration[] => {
    return registrations.filter(r => r.eventId === eventId);
  };

  const getUserRegistrations = (userId: string): Registration[] => {
    return registrations.filter(r => r.userId === userId);
  };

  const isUserRegistered = (eventId: string, userId: string): boolean => {
    return registrations.some(r => r.eventId === eventId && r.userId === userId);
  };

  return (
    <EventContext.Provider value={{
      events,
      registrations,
      registerForEvent,
      getEventRegistrations,
      getUserRegistrations,
      isUserRegistered,
    }}>
      {children}
    </EventContext.Provider>
  );
};
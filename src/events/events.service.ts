import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto.js';
import { UpdateEventDto } from './dto/update-event.dto.js';

@Injectable()
export class EventsService {
  private readonly events = [
    {
      id: 1,
      title: 'Rooftop Jazz Night',
      venue: 'Rooftop Stage',
      date: '2026-12-12',
      seatsLeft: 80,
    },
    {
      id: 2,
      title: 'Dhaka Dev Summit',
      venue: 'Expo Hall 2',
      date: '2027-01-18',
      seatsLeft: 450,
    },
    {
      id: 3,
      title: 'Indie Film Weekend',
      venue: 'Old Town Cinema',
      date: '2027-02-05',
      seatsLeft: 0,
    },
  ];

  create(createEventDto: CreateEventDto) {
    return 'This action adds a new event';
  }

  findAll() {
    return this.events;
  }

  findOne(id: number) {
    const event = this.events.find((e) => e.id === id);

    if(!event) {
      throw new NotFoundException(`Event ${id} not found`);
    }

    return event;
  }

  update(id: number, updateEventDto: UpdateEventDto) {
    return `This action updates a #${id} event`;
  }

  remove(id: number) {
    return `This action removes a #${id} event`;
  }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto.js';
import { UpdateEventDto } from './dto/update-event.dto.js';
import { Event } from './entities/event.entity.js';

@Injectable()
export class EventsService {
  private readonly events: Event[] = [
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

  create(dto: CreateEventDto): Event {
    const ids = this.events.map((e) => e.id);
    const nextId = ids.length > 0 ? Math.max(...ids) + 1 : 1;

    const event: Event = {
      id: nextId,
      title: dto.title,
      venue: dto.venue,
      date: dto.date,
      seatsLeft: dto.capacity,
    }

    this.events.push(event);
    return event;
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
    const event = this.findOne(id);
    Object.assign(event, updateEventDto);
    return event;
  }

  remove(id: number) {
    const event = this.findOne(id);
    const idx = this.events.indexOf(event);
    
    // delete item
    this.events.splice(idx, 1);

    return event;
  }
}

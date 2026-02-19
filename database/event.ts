import { kMaxLength } from 'buffer';
import { Schema }   from 'mongoose';

export interface IEvent  extends Document  {
    title: string;
    slug: string;
    description: string;
    overview: string;
    image: string;
    venue: string;
    date: Date;
    location: string;
    time: string;
    mode: string;
    audience: string;
    agenda: string;
    organizer: string;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
}

const EventSchema = new Schema<IEvent>({
    title: { type: String, required: [true, "Title is required"], trim:true, maxlength: [200, "Title must be less than 200 characters"] },
    slug: { type: String, required: true, unique: true,lowercase: true, trim: true  },
    description: { type: String, required: [true, "Description is required"], trim:true, maxlength: [2000, "Description must be less than 2000 characters"] },
    overview: { type: String, required: [true, "Overview is required"], trim:true, maxlength: [1000, "Overview must be less than 1000 characters"] },
    image: { type: String, required: [true, "Image URL is required"], trim:true },
    venue: { type: String, required: [true, "Venue is required"], trim:true, maxlength: [200, "Venue must be less than 200 characters"] },
    date: { type: Date, required: [true, "Date is required"] },
    location: { type: String, required: [true, "Location is required"], trim:true, maxlength: [200, "Location must be less than 200 characters"] },
    time: { type: String, required: [true, "Time is required"], trim:true, maxlength: [100, "Time must be less than 100 characters"] },
    mode: { type: String, required: [true, "Mode is required"], trim:true, maxlength: [100, "Mode must be less than 100 characters"] },
    audience: { type: String, required: [true, "Audience is required"], trim:true, maxlength: [200, "Audience must be less than 200 characters"] },
    agenda: { type: String, required: [true, "Agenda is required"], trim:true, maxlength: [2000, "Agenda must be less than 2000 characters"] },
    organizer: { type: String, required: [true, "Organizer is required"], trim:true, maxlength: [200, "Organizer must be less than 200 characters"] },
    tags: { type: [String], required: [true, "Tags are required"], trim:true }
}, { timestamps: true });

EventSchema.pre('save', function(next) {
    const event = this as IEvent;
    if (event.isModified('title') || event.isNew) {
        event.slug = generateSlug(event.title);
    next();
});

export default EventSchema;
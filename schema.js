// schema.js
const { GraphQLObjectType, GraphQLString, GraphQLList, GraphQLSchema } = require('graphql');
const { events, speakers, locations } = require('./data');

// SPEAKER TYPE
const SpeakerType = new GraphQLObjectType({
    name: 'Speaker',
    fields: () => ({
        id: { type: GraphQLString },
        name: { type: GraphQLString },
        expertise: { type: GraphQLString }
    })
});

// LOCATION TYPE
const LocationType = new GraphQLObjectType({
    name: 'Location',
    fields: () => ({
        id: { type: GraphQLString },
        name: { type: GraphQLString },
        city: { type: GraphQLString }
    })
});

// EVENT TYPE
const EventType = new GraphQLObjectType({
    name: 'Event',
    fields: () => ({
        id: { type: GraphQLString },
        name: { type: GraphQLString },
        date: { type: GraphQLString },
        speakers: {
            type: new GraphQLList(SpeakerType),
            resolve(parent) {
                return speakers.filter(s => parent.speakerIds.includes(s.id));
            }
        },
        location: {
            type: LocationType,
            resolve(parent) {
                return locations.find(l => l.id === parent.locationId);
            }
        }
    })
});

// ROOT QUERY
const RootQuery = new GraphQLObjectType({
    name: 'RootQueryType',
    fields: {
        event: {
            type: EventType,
            args: { id: { type: GraphQLString } },
            resolve(_, args) {
                return events.find(event => event.id === args.id);
            }
        },
        events: {
            type: new GraphQLList(EventType),
            resolve() {
                return events;
            }
        }
    }
});

module.exports = new GraphQLSchema({
    query: RootQuery
});

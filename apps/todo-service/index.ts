import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { userTypedefs, todoTypedefs } from './src/graphql/schema';
import { resolvers } from './src/graphql/resolvers';

const startServer = async () => {
  const server = new ApolloServer({
    resolvers: resolvers,
    typeDefs: [userTypedefs, todoTypedefs],
  });
  const { url } = await startStandaloneServer(server, {
    listen: { port: Number(process.env.PORT) || 8080 },
    // context: async ({ req }) => {
    //   return db;
    // },
  });
  console.log(`graphql is running on ${url}`);
};

startServer().catch((err) => {
  console.error('server is failed', err);
});

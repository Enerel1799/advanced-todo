import { gql } from 'graphql-tag';

export const userTypedefs = gql`
  type User {
    id: ID!
    username: String!
    email: String!
    exp: Int!
    level: Int!
    todos: [Todo]!
  }

  type Response {
    message: String!
  }

  type Query {
    getUserById(userId: ID!): User!
    getUsers: [User]!
  }

  type Mutation {
    createUser(name: String!): Response!
    deleteUser(userId: ID!): Response!
  }
`;

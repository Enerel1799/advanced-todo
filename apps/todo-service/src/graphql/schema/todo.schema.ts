import { gql } from 'graphql-tag';

export const todoTypedefs = gql`
  type Todo {
    id: ID!
    title: String!
    isCompleted: Boolean!
    description: String
  }

  type Response {
    message: String!
  }

  type Query {
    getTodoByUserId(userId: ID!): [Todo]!
  }

  type Mutation {
    createTodo(title: String!): Response!
    deleteTodo(todoId: ID!): Response!
  }
`;

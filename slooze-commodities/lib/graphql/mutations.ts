// lib/graphql/mutations.ts

import { gql } from '@apollo/client';

export const LOGIN = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        email
        name
        role
      }
    }
  }
`;

export const ADD_PRODUCT = gql`
  mutation AddProduct($input: ProductInput!) {
    addProduct(input: $input) {
      id
      name
      category
      unit
      price
      stock
      updatedAt
    }
  }
`;

export const UPDATE_PRODUCT = gql`
  mutation UpdateProduct($id: String!, $input: ProductInput!) {
    updateProduct(id: $id, input: $input) {
      id
      name
      category
      unit
      price
      stock
      updatedAt
    }
  }
`;
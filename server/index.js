// server.js
const { ApolloServer, gql } = require('apollo-server');

// Schéma GraphQL minimal
const typeDefs = gql`
  type Compte {
    id: ID!
    solde: Float!
    type: String!
    dateCreation: String!
  }

  type Transaction {
    id: ID!
    type: String!
    montant: Float!
    date: String!
    compte: Compte!
  }

  type Query {
    allComptes: [Compte!]!
    allTransactions: [Transaction!]!
  }

  input CompteRequest {
    solde: Float!
    type: String!
  }

  input TransactionRequest {
    type: String!
    montant: Float!
    compteId: ID!
  }

  type Mutation {
    saveCompte(compte: CompteRequest!): Compte!
    addTransaction(transactionRequest: TransactionRequest!): Transaction!
  }
`;

// Données simulées
const comptes = [
  { id: '1', solde: 1000, type: 'COURANT', dateCreation: '2025-12-23' },
  { id: '2', solde: 500, type: 'EPARGNE', dateCreation: '2025-12-23' },
];

const transactions = [];

const resolvers = {
  Query: {
    allComptes: () => comptes,
    allTransactions: () => transactions,
  },
  Mutation: {
    saveCompte: (_, { compte }) => {
      const newCompte = {
        id: String(comptes.length + 1),
        solde: compte.solde,
        type: compte.type,
        dateCreation: new Date().toISOString(),
      };
      comptes.push(newCompte);
      return newCompte;
    },
    addTransaction: (_, { transactionRequest }) => {
      const compte = comptes.find(c => c.id === transactionRequest.compteId);
      if (!compte) throw new Error("Compte introuvable");
      const newTransaction = {
        id: String(transactions.length + 1),
        type: transactionRequest.type,
        montant: transactionRequest.montant,
        date: new Date().toISOString(),
        compte,
      };
      transactions.push(newTransaction);
      return newTransaction;
    }
  }
};

const server = new ApolloServer({ typeDefs, resolvers });

server.listen({ port: 4000 }).then(({ url }) => {
  console.log(`Server ready at ${url}`);
});

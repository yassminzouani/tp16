import React, { useEffect, useState } from "react";
import { client } from "../apollo/client";
import { GET_ALL_TRANSACTIONS } from "../graphql/queries";

const TransactionList = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    client.query({ query: GET_ALL_TRANSACTIONS })
      .then(result => setTransactions(result.data.allTransactions))
      .catch(err => setError(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur : {error.message}</p>;

  return (
    <div>
      {transactions.map(tx => (
        <div key={tx.id}>
          <p>ID: {tx.id}</p>
          <p>Type: {tx.type}</p>
          <p>Montant: {tx.montant}€</p>
          <p>Compte ID: {tx.compte.id}</p>
        </div>
      ))}
    </div>
  );
};

export default TransactionList;

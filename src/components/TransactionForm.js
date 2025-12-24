import React, { useState } from "react";
import { client } from "../apollo/client";
import { ADD_TRANSACTION } from "../graphql/mutations";
import { GET_ALL_TRANSACTIONS } from "../graphql/queries";

const TransactionForm = ({ onTransactionAdded }) => {
  const [compteId, setCompteId] = useState("");
  const [type, setType] = useState("DEPOT");
  const [montant, setMontant] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await client.mutate({
        mutation: ADD_TRANSACTION,
        variables: {
          transactionRequest: {
            compteId,
            type,
            montant: parseFloat(montant),
          },
        },
      });

      // Refetch ou callback pour mettre à jour la liste
      if (onTransactionAdded) onTransactionAdded();

      setCompteId("");
      setType("DEPOT");
      setMontant("");
    } catch (err) {
      console.error(err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded bg-white">
      <h2 className="text-xl font-bold mb-2">Ajouter une Transaction</h2>

      <label className="block">
        ID du compte :
        <input
          type="text"
          value={compteId}
          onChange={(e) => setCompteId(e.target.value)}
          required
          className="border p-2 w-full rounded mt-1"
          placeholder="Entrez l'ID du compte"
        />
      </label>

      <label className="block">
        Type de transaction :
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          required
          className="border p-2 w-full rounded mt-1"
        >
          <option value="DEPOT">Dépôt</option>
          <option value="RETRAIT">Retrait</option>
        </select>
      </label>

      <label className="block">
        Montant :
        <input
          type="number"
          value={montant}
          onChange={(e) => setMontant(e.target.value)}
          required
          className="border p-2 w-full rounded mt-1"
          placeholder="Entrez le montant"
        />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        {loading ? "Ajout en cours..." : "Ajouter"}
      </button>

      {error && <p className="text-red-500 mt-2">Erreur : {error.message}</p>}
    </form>
  );
};

export default TransactionForm;

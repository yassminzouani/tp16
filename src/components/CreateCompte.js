import React, { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { SAVE_COMPTE } from "../graphql/mutations";
import { GET_ALL_COMPTES } from "../graphql/queries";

const CreateCompte = () => {
  const [solde, setSolde] = useState(0);
  const [type, setType] = useState("COURANT");

  const [saveCompte, { loading, error }] = useMutation(SAVE_COMPTE, {
    refetchQueries: [{ query: GET_ALL_COMPTES }],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await saveCompte({
      variables: { compte: { solde, type } },
    });
    setSolde(0);
    setType("COURANT");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded">
      <h2 className="text-lg font-bold mb-3">Créer un Compte</h2>

      <label className="block mb-2">
        Solde :
        <input
          type="number"
          value={solde}
          onChange={(e) => setSolde(Number(e.target.value))}
          className="border p-1 ml-2"
          required
        />
      </label>

      <label className="block mb-2">
        Type :
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border p-1 ml-2"
        >
          <option value="COURANT">Courant</option>
          <option value="EPARGNE">Épargne</option>
        </select>
      </label>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-1 rounded"
        disabled={loading}
      >
        {loading ? "Création..." : "Créer"}
      </button>

      {error && <p className="text-red-600 mt-2">{error.message}</p>}
    </form>
  );
};

export default CreateCompte;

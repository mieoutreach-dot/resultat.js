export default async function handler(req, res) {
    if (req.method !== "GET") {
        return res.status(405).json({
            erreur: "Méthode non autorisée"
        });
    }

    const { task_id } = req.query || {};

    if (!task_id || typeof task_id !== "string") {
        return res.status(400).json({
            erreur: "Identifiant de tâche manquant"
        });
    }

    const cleAPI = process.env.YOUCAM_API_KEY;

    if (!cleAPI) {
        return res.status(500).json({
            erreur: "Clé API non configurée"
        });
    }

    try {
        const reponse = await fetch(
            https://yce-api-01.makeupar.com/s2s/v2.1/task/hair-transfer/${encodeURIComponent(task_id)},
            {
                method: "GET",
                headers: {
                    "Authorization": Bearer ${cleAPI}
                }
            }
        );

        const resultat = await reponse.json();

        if (!reponse.ok) {
            return res.status(502).json({
                erreur: "Erreur lors de la récupération du résultat"
            });
        }

        return res.status(200).json({
            statut: resultat.data?.task_status || "en_cours",
            image: resultat.data?.results?.url || null,
            erreur: resultat.data?.error || null
        });

    } catch (erreur) {
        return res.status(500).json({
            erreur: "Erreur serveur"
        });
    }
}
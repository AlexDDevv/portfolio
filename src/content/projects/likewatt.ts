import type { Project } from "@/types/project"

/** Expérience en entreprise : pas de badge de statut, pas de lien Code / Démo, pas de visuels (code et interface non publics). */
export const likewatt: Project = {
  slug: "likewatt",
  kind: "work",
  stack: [
    "React",
    "TypeScript",
    "TanStack",
    "Zustand",
    "Tailwind",
    "NestJS",
    "TanStack Start",
    "MongoDB",
    "MariaDB",
    "Redis",
    "WebSocket",
    "Docker",
    "Figma",
  ],
  updatedAt: "2026-12-01",
  content: {
    fr: {
      title: "Likewatt",
      summary:
        "Éditeur d'Optiwize, un logiciel SaaS qui dimensionne et optimise des projets d'autoconsommation photovoltaïque. Migration du front legacy vers React 18 et TanStack, refonte du simulateur Leads, recueil des consentements anti-fraude exigé par Enedis, OCR des factures et intégration d'Aurora Solar.",
      dates: "Sept. 2024 → aujourd'hui",
      context: [
        "Likewatt est un éditeur SaaS dans les énergies renouvelables, basé à Villeurbanne. Son logiciel, Optiwize, sert à plus de 2 000 professionnels, bureaux d'études et installateurs notamment, pour dimensionner des projets d'autoconsommation photovoltaïque, individuels ou collectifs. Parmi ses clients figurent des équipes de TotalEnergies, du Crédit Agricole et d'Eiffage.",
        "J'y suis développeur full stack : en alternance de septembre 2024 à novembre 2025, puis en poste depuis novembre 2025.",
      ],
      problem: [
        "Une application legacy en composants de classe React, avec une interface vieillissante et des chargements lents.",
        "Des consentements de clients finaux recueillis par simple e-mail ou PDF, sans contrôle, ce qui ouvrait la porte à la fraude. Enedis a exigé qu'on corrige ce point pour conserver l'accès à son API, dont dépend le logiciel.",
        "Une intégration d'Aurora Solar commencée par un collègue, dont il restait plus de la moitié à faire.",
      ],
      work: [
        "Migration de l'application legacy vers React 18, TanStack Router et TanStack Query : cache des données serveur, routage typé, chargements nettement plus rapides.",
        "Conception et développement du recueil des consentements : accord du titulaire par lien e-mail à durée limitée, contrôles anti-fraude (adresses jetables, domaines liés au client, auto-consentement probable), revue des cas suspects par l'équipe, blocage et déblocage des projets en temps réel.",
        "Demandes de consentement groupées pour les projets collectifs : plusieurs compteurs d'un même titulaire en un seul e-mail, avec enregistrement en brouillon.",
        "Reprise et finalisation de l'intégration d'Aurora Solar (calepinage 3D) : SSO, webhook de fin de simulation relayé au front par WebSocket, essai gratuit avec quotas, administration du module.",
        "Refonte complète de Leads, le second produit de Likewatt, de la maquette au déploiement : un simulateur photovoltaïque en marque blanche que les installateurs intègrent à leur site. Le prospect renseigne son compteur ou importe sa facture, obtient une estimation, et l'installateur reçoit le contact. Réécrit en TanStack Start pour s'aligner sur la nouvelle interface d'Optiwize.",
        "Intégration de l'OCR Koncile pour lire les factures d'électricité à la création d'un projet, dans Optiwize comme dans Leads : appels signés entre services, documents cloisonnés par espace de travail.",
        "Partage d'un résultat d'optimisation à des tiers : lien à jeton en lecture seule, révocation, historique, limitation des renvois.",
        "Participation, en équipe, à la migration de Firebase vers MongoDB et au découpage en micro-services.",
        "Maquettes Figma, intégration des interfaces et adaptation mobile.",
      ],
      technical: [],
      difficulties: [
        {
          label: "Bloquer la fraude sans bloquer les clients",
          value:
            "Un contrôle trop strict refuse des demandes légitimes, un contrôle trop lâche laisse passer l'auto-consentement. Les cas certains sont bloqués (adresse jetable, même domaine que le compte). Les cas probables, comme un nom de membre dans l'adresse ou le sigle de l'entreprise dans le domaine, ne déclenchent qu'un signal pour l'équipe, qui tranche.",
        },
        {
          label: "Reprendre le code d'un collègue",
          value:
            "Sur Aurora, comprendre les choix déjà faits avant de poursuivre, terminer l'intégration, puis retirer ce qui ne servait plus.",
        },
      ],
      result: [
        "Le recueil des consentements respecte les exigences posées par Enedis, et l'accès à son API, dont dépend le logiciel, est maintenu.",
        "La refonte menée en équipe (interface, micro-services, migration vers MongoDB) a fait passer le chargement d'environ 4 s à 1 s, et de 10 s à 3 s sur les écrans les plus lourds, d'après les mesures de l'équipe.",
        "Une base de code modernisée que l'équipe fait évoluer plus facilement.",
      ],
      gallery: [],
    },
    en: {
      title: "Likewatt",
      summary:
        "Publisher of Optiwize, a SaaS tool that sizes and optimizes solar self-consumption projects. Migrated the legacy front end to React 18 and TanStack, rebuilt the Leads simulator, built the anti-fraud consent workflow required by Enedis, added bill OCR and integrated Aurora Solar.",
      dates: "Sept. 2024 → present",
      context: [
        "Likewatt is a renewable energy SaaS publisher based in Villeurbanne, France. Its software, Optiwize, is used by more than 2,000 professionals, mainly engineering firms and installers, to size individual and collective solar self-consumption projects. Its customers include teams at TotalEnergies, Crédit Agricole and Eiffage.",
        "I work there as a full-stack developer: as a work-study student from September 2024 to November 2025, then full-time since November 2025.",
      ],
      problem: [
        "A legacy application written with React class components, with an outdated interface and slow loading.",
        "End-customer consents collected by plain email or PDF, with no checks, which left the door open to fraud. Enedis, the French electricity grid operator, required this to be fixed for the company to keep access to its API, which the software depends on.",
        "An Aurora Solar integration started by a colleague, with more than half of the work left to do.",
      ],
      work: [
        "Migrated the legacy application to React 18, TanStack Router and TanStack Query: server-state caching, type-safe routing, noticeably faster loading.",
        "Designed and built the consent workflow: meter-holder approval through a time-limited email link, anti-fraud checks (disposable addresses, customer-related domains, likely self-consent), review queue for suspicious cases, real-time project blocking and unblocking.",
        "Bulk consent requests for collective projects: several meters from the same holder in a single email, with draft saving.",
        "Took over and completed the Aurora Solar integration (3D solar panel layout): SSO, simulation-complete webhook relayed to the front end over WebSocket, free trial with quotas, module administration.",
        "Rebuilt Leads, Likewatt's second product, from mockups to deployment: a white-label solar simulator that installers embed on their website. Prospects enter their meter or upload their bill, get an estimate, and the installer receives the lead. Rewritten with TanStack Start to match the new Optiwize interface.",
        "Integrated the Koncile OCR to read electricity bills when a project is created, in both Optiwize and Leads: signed calls between services, documents isolated per workspace.",
        "Sharing of optimization results with third parties: read-only token link, revocation, history, resend throttling.",
        "Took part, as a team, in the migration from Firebase to MongoDB and the split into microservices.",
        "Figma mockups, interface implementation and mobile adaptation.",
      ],
      technical: [],
      difficulties: [
        {
          label: "Stopping fraud without stopping customers",
          value:
            "A check that is too strict rejects legitimate requests; one that is too loose lets self-consent through. Clear-cut cases are blocked (disposable address, same domain as the account). Likely cases, such as a team member's name in the address or the company's acronym in the domain, only raise a flag for the team, who make the call.",
        },
        {
          label: "Picking up a colleague's code",
          value:
            "On Aurora, understanding the choices already made before moving on, finishing the integration, then removing what was no longer used.",
        },
      ],
      result: [
        "The consent workflow meets the requirements set by Enedis, and access to its API, which the software depends on, has been kept.",
        "The redesign carried out as a team (interface, microservices, migration to MongoDB) brought load times from about 4 s down to 1 s, and from 10 s to 3 s on the heaviest screens, according to the team's measurements.",
        "A modernized codebase the team can evolve more easily.",
      ],
      gallery: [],
    },
  },
}

// Bloc « Que s'est-il passé ? » de la page Réparation de dentier. Un choix affiche des gestes simples et le
// bouton d'appel. Rien n'est saisi ni envoyé : la mesure d'audience sait que le bloc a servi, jamais quel cas a été choisi.
// Textes propres à Céramodent : ne pas reprendre ceux de tech-dentaire.fr (contenu dupliqué).
import { track } from "./consent.ts";

const GESTES: Record<string, { titre: string; liste: string[] }> = {
  fendu: {
    titre: "Une base fendue se reprend mieux sans colle",
    liste: [
      "Gardez les deux parties ensemble dans un sachet ou une boîte.",
      "Ne posez pas de ruban adhésif sur la fente.",
      "Repérez si la fente traverse toute la base ou seulement un bord.",
    ],
  },
  dent: {
    titre: "Mettez la dent de côté, même abîmée",
    liste: [
      "Ne la jetez pas, elle peut souvent retrouver sa place.",
      "Évitez de la remettre vous-même avec un produit du commerce.",
      "Notez sa position, en haut ou en bas, devant ou sur le côté.",
    ],
  },
  crochet: {
    titre: "Laissez le crochet tel quel",
    liste: [
      "Pas de pince pour le resserrer ou le redresser.",
      "Récupérez le bout de métal qui a sauté.",
      "Retirez l'appareil s'il vous pique ou vous gêne.",
    ],
  },
  tombe: {
    titre: "Après une chute, regardez-le de près",
    liste: [
      "Cherchez une fêlure fine, souvent visible à contre-jour.",
      "Ramassez tous les éclats, même minuscules.",
      "Ne le remettez pas en bouche s'il a changé de forme.",
    ],
  },
  bouge: {
    titre: "Un dentier qui bouge mérite un appel",
    liste: [
      "Évitez les pâtes et coussinets en trop grande quantité.",
      "Ne retouchez pas la résine à la lime ou au papier de verre.",
      "Si vous la connaissez, notez l'année de sa fabrication.",
    ],
  },
  autre: {
    titre: "Décrivez-le simplement au téléphone",
    liste: [
      "Pas besoin des mots techniques, on vous guide.",
      "Ayez l'appareil sous les yeux quand vous appelez.",
      "Dites-nous s'il a déjà été réparé une fois.",
    ],
  },
};

export function initAide() {
  const bloc = document.getElementById("que-faire");
  const zone = bloc?.querySelector<HTMLElement>(".aide__gestes");
  const reponse = bloc?.querySelector<HTMLElement>(".aide__reponse");
  if (!bloc || !zone || !reponse) return;
  const boutons = bloc.querySelectorAll<HTMLButtonElement>("button[data-cas]");
  let mesure = false;

  boutons.forEach((bouton) =>
    bouton.addEventListener("click", () => {
      const g = GESTES[bouton.dataset.cas ?? ""];
      if (!g) return;
      boutons.forEach((b) => b.setAttribute("aria-pressed", String(b === bouton)));
      const titre = document.createElement("h3");
      titre.textContent = g.titre;
      const liste = document.createElement("ol");
      for (const texte of g.liste) {
        const li = document.createElement("li");
        li.textContent = texte;
        liste.append(li);
      }
      zone.replaceChildren(titre, liste);
      reponse.hidden = false;
      const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      reponse.scrollIntoView({ block: "nearest", behavior: calme ? "auto" : "smooth" });
      if (!mesure) track("repair_help_used", {});
      mesure = true;
    }),
  );
}

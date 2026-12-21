/* Carte « bientôt » : réserve la place d’une future fonction */
export function placeholder(id, tab, title, text) {
  return {
    id, tab,
    mount(el) { el.innerHTML = '<div class="card-title">' + title + '</div><div class="empty">' + text + '</div>'; },
    update() {}
  };
}

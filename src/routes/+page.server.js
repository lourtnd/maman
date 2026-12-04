import { supabase } from '#lib/supabaseClient';
import { redirect, fail } from '@sveltejs/kit';

export async function load() {
  const { data, error } = await supabase
    .from('media')
    .select('*');

  if (error) {
    console.error('Error loading media:', error.message);
    return { media: [], error: error.message };
  }

  return {
    media: data ?? [],
    error: null
  };
}

export const actions = {
  addMedia: async ({ request }) => {
    const formData = await request.formData();

    const name = formData.get('name');
    const type = Number(formData.get('type'));
    const importance = Number(formData.get('importance'));
    const commentaire = formData.get('commentaire');

    // Vérification des données
    if (
      typeof name !== 'string' ||
      !name.trim() ||
      !Number.isInteger(type) ||
      type < 1 ||
      type > 4 ||
      !Number.isFinite(importance) ||
      importance < 0 ||
      importance > 5
    ) {
      return fail(400, {
        error: 'Formulaire invalide'
      });
    }

    const { error } = await supabase
      .from('media')
      .insert({
        name: name.trim(),
        type,
        importance,
        commentaire
      });

    if (error) {
      console.error('Error inserting media:', error.message);

      return fail(500, {
        error: 'Erreur lors de l’ajout du média'
      });
    }

    // IMPORTANT : pas de return avant cette ligne
    redirect(303, '/');
  },
  updateSeen: async ({ request }) => {
    const formData = await request.formData();

    const id = Number(formData.get('id'));
    const seen = Number(formData.get('seen'));

    if (!Number.isInteger(id) || id <= 0 || ![0, 1].includes(seen)) {
      return fail(400, { error: 'Données invalides' });
    }

    const { error } = await supabase
      .from('media')
      .update({ seen })
      .eq('id', id);

    if (error) {
      console.error('Error updating seen:', error.message);
      return fail(500, { error: 'Erreur lors de la mise à jour' });
    }

    return { success: true };
  },

  deleteMedia: async ({ request }) => {
      const formData = await request.formData();
      const id = Number(formData.get('id'));

      if (!Number.isInteger(id) || id <= 0) {
          return fail(400, { error: 'Identifiant invalide' });
      }

      const { error } = await supabase
          .from('media')
          .delete()
          .eq('id', id);

      if (error) {
          console.error(error);
          return fail(500, { error: error.message });
      }

      return { success: true };
  },
};
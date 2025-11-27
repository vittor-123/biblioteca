import vine from '@vinejs/vine'
/**
 * Validates the usuario's creation action
 */
export const createUsuariosValidator = vine.compile(
  vine.object({
    titulo: vine.string().trim().minLength(6),
    autor: vine.string().trim().minLength(6),
    genero: vine.string().trim().minLength(6),
    dataPublicacao: vine.date()
  })
)

/**
 * Validates the Usuario's creation action
 */
export const updatePostValidator = vine.compile(
  vine.object({
       titulo: vine.string().trim().minLength(6),
    autor: vine.string().trim().minLength(6),
    genero: vine.string().trim().minLength(6),
    dataPublicacao: vine.date()
  })
)
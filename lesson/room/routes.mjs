import { dd365Files } from '../../lib/i18n.ts'

export const design = {
  main: {
    head: '#root > header.bar, #root .fs-header',
    nav: ['k:craft', 'k:glossary', 'k:print'],
    guide: 'k:rules',
    undo: 'k:undo',
    files: [
      {
        action: 'k:print',
        caption: dd365Files.main_primary_1,
      },
      {
        action: 'k:craft',
        caption: dd365Files.main_primary_2,
      },
    ],
    alternate: {
      when: '#root .fs-work',
      nav: ['k:fsBack', 'k:fsFinish'],
      guide: null,
      undo: 'k:fsUndo',
      redo: 'k:fsRedo',
      files: [
        {
          action: 'k:fsFinish',
          caption: dd365Files.main_alternate_1,
        },
        {
          action: 'k:fsFiles',
          caption: dd365Files.main_alternate_2,
        },
      ],
    },
  },
}

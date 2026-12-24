import { StringColumn, Table } from '@servicenow/sdk/core'

export const x_2226902_nasaq2_nasaq2_table1 = Table({
    actions: {
        read: true,
        update: true,
        delete: false,
        create: true,
    },
    allowClientScripts: true,
    allowConfiguration: false,
    allowNewFields: true,
    allowUiActions: true,
    allowWebServiceAccess: true,
    attributes: {
        enforce_dot_walk_cross_scope_access: true,
    },
    label: 'Nasaq2 Table1',
    name: 'x_2226902_nasaq2_nasaq2_table1',
    schema: {
        number: StringColumn({
            attributes: {
                edge_encryption_enabled: true,
            },
            default: 'javascript:global.getNextObjNumberPadded();',
            maxLength: 40,
        }),
        mariam_field: StringColumn({
            label: 'mariam field',
            maxLength: 40,
        }),
        toqa3: StringColumn({
            label: [
                {
                    label: 'Toqa3',
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
        toqa2: StringColumn({
            label: [
                {
                    label: 'Toqa2',
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
        toqa: StringColumn({
            label: [
                {
                    plural: '',
                },
            ],
            maxLength: 40,
        }),
    },
    dbObjectId: true,
})

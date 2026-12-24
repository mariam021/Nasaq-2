import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['3ec0022ec3959750eb78961d050131a1'],
    description:
        'Allow write for records in x_2226902_nasaq2_nasaq2_table1, for users with role x_2226902_nasaq2.user.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'write',
    roles: ['x_2226902_nasaq2.user'],
    table: 'x_2226902_nasaq2_nasaq2_table1',
})

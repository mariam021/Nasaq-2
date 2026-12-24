import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['bec0022ec3959750eb78961d0501315c'],
    description: 'Allow read for records in x_2226902_nasaq2_nasaq2_table1, for users with role x_2226902_nasaq2.user.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'read',
    roles: ['x_2226902_nasaq2.user'],
    table: 'x_2226902_nasaq2_nasaq2_table1',
})

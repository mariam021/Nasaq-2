import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['a2c0ceeac3959750eb78961d050131b1'],
    description:
        'Allow create for records in x_2226902_nasaq2_nasaq2_table1, for users with role x_2226902_nasaq2.user.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'create',
    roles: ['x_2226902_nasaq2.user'],
    table: 'x_2226902_nasaq2_nasaq2_table1',
})

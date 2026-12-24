import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['6ac0022ec3959750eb78961d05013113'],
    description:
        'Allow create for records in x_2226902_nasaq2_nasaq2_table1, for users with role x_2226902_nasaq2.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'create',
    roles: ['x_2226902_nasaq2.admin'],
    table: 'x_2226902_nasaq2_nasaq2_table1',
})

import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '3ec0022ec3959750eb78961d050131a1': {
                        table: 'sys_security_acl'
                        id: '3ec0022ec3959750eb78961d050131a1'
                    }
                    '43c0022ec3959750eb78961d050131f3': {
                        table: 'sys_security_acl'
                        id: '43c0022ec3959750eb78961d050131f3'
                    }
                    '6ac0022ec3959750eb78961d05013113': {
                        table: 'sys_security_acl'
                        id: '6ac0022ec3959750eb78961d05013113'
                    }
                    '76c0022ec3959750eb78961d05013166': {
                        table: 'sys_security_acl'
                        id: '76c0022ec3959750eb78961d05013166'
                    }
                    '8fc0022ec3959750eb78961d050131fc': {
                        table: 'sys_security_acl'
                        id: '8fc0022ec3959750eb78961d050131fc'
                    }
                    a2c0ceeac3959750eb78961d050131b1: {
                        table: 'sys_security_acl'
                        id: 'a2c0ceeac3959750eb78961d050131b1'
                    }
                    b6c0022ec3959750eb78961d050131ab: {
                        table: 'sys_security_acl'
                        id: 'b6c0022ec3959750eb78961d050131ab'
                    }
                    bec0022ec3959750eb78961d0501315c: {
                        table: 'sys_security_acl'
                        id: 'bec0022ec3959750eb78961d0501315c'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '8f43a1da690446efa61e53997d84735b'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'e471c38ef0be4aa4942bca70fc5d2304'
                    }
                }
                composite: [
                    {
                        table: 'sys_security_acl_role'
                        id: '03c0422ec3959750eb78961d05013115'
                        key: {
                            sys_security_acl: '43c0022ec3959750eb78961d050131f3'
                            sys_user_role: {
                                id: '730f7d2ac3959750eb78961d05013193'
                                key: {
                                    name: 'x_2226902_nasaq2.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0f7da1fd8b54449386bdd367a7a0e8c0'
                        key: {
                            name: 'x_2226902_nasaq2_nasaq2_table1'
                            element: 'toqa'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1051d51301f1406b9a77d5cf44faf4f5'
                        key: {
                            name: 'x_2226902_nasaq2_nasaq2_table1'
                            element: 'mariam_field'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '19f87fb10ad140a0bb0f9cd1e159bef9'
                        key: {
                            name: 'x_2226902_nasaq2_nasaq2_table1'
                            element: 'toqa2'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '254694419d0b4cf8a308bd42547edfec'
                        key: {
                            name: 'x_2226902_nasaq2_nasaq2_table1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '25855b3c306b49ab80c1c5edac407270'
                        key: {
                            name: 'x_2226902_nasaq2_nasaq2_table1'
                            element: 'toqa3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '342a54d42b78488799f2a872ee9628c2'
                        key: {
                            name: 'x_2226902_nasaq2_nasaq2_table1'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3ac0022ec3959750eb78961d05013120'
                        key: {
                            sys_security_acl: 'a2c0ceeac3959750eb78961d050131b1'
                            sys_user_role: {
                                id: '730f7d2ac3959750eb78961d05013193'
                                key: {
                                    name: 'x_2226902_nasaq2.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3ac0022ec3959750eb78961d0501316f'
                        key: {
                            sys_security_acl: '76c0022ec3959750eb78961d05013166'
                            sys_user_role: {
                                id: '7b0f7d2ac3959750eb78961d05013187'
                                key: {
                                    name: 'x_2226902_nasaq2.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3d6346dd54e64fd78f9725ea7cb08fe6'
                        key: {
                            name: 'x_2226902_nasaq2_nasaq2_table1'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '42c0ceeac3959750eb78961d0501316e'
                        key: {
                            name: 'x_2226902_nasaq2_nasaq2_table1'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '53c0422ec3959750eb78961d05013106'
                        key: {
                            sys_security_acl: '8fc0022ec3959750eb78961d050131fc'
                            sys_user_role: {
                                id: '7b0f7d2ac3959750eb78961d05013187'
                                key: {
                                    name: 'x_2226902_nasaq2.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5ff791d50f8045e294512a59e4fc6e99'
                        key: {
                            name: 'x_2226902_nasaq2_nasaq2_table1'
                            element: 'toqa3'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '6dc08eeac3959750eb78961d050131ad'
                        key: {
                            name: 'x_2226902_nasaq2_nasaq2_table1'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '730f7d2ac3959750eb78961d05013193'
                        key: {
                            name: 'x_2226902_nasaq2.user'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '7b0f7d2ac3959750eb78961d05013187'
                        key: {
                            name: 'x_2226902_nasaq2.admin'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8ec0ceeac3959750eb78961d05013173'
                        key: {
                            sys_ui_section: {
                                id: '42c0ceeac3959750eb78961d0501316e'
                                key: {
                                    name: 'x_2226902_nasaq2_nasaq2_table1'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8fec7b86681e428a840a1a2ec12885ed'
                        key: {
                            name: 'x_2226902_nasaq2_nasaq2_table1'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a43d05e210a2431fb8e2c64794cd24ad'
                        key: {
                            name: 'x_2226902_nasaq2_nasaq2_table1'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bec0022ec3959750eb78961d05013142'
                        key: {
                            sys_security_acl: '6ac0022ec3959750eb78961d05013113'
                            sys_user_role: {
                                id: '7b0f7d2ac3959750eb78961d05013187'
                                key: {
                                    name: 'x_2226902_nasaq2.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c7c0022ec3959750eb78961d050131cd'
                        key: {
                            sys_security_acl: 'b6c0022ec3959750eb78961d050131ab'
                            sys_user_role: {
                                id: '7b0f7d2ac3959750eb78961d05013187'
                                key: {
                                    name: 'x_2226902_nasaq2.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cbc0022ec3959750eb78961d050131c3'
                        key: {
                            sys_security_acl: '3ec0022ec3959750eb78961d050131a1'
                            sys_user_role: {
                                id: '730f7d2ac3959750eb78961d05013193'
                                key: {
                                    name: 'x_2226902_nasaq2.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd014d921814246b0975bb29fc821e2dd'
                        key: {
                            name: 'x_2226902_nasaq2_nasaq2_table1'
                            element: 'mariam_field'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e5d009a6c74a4fb999bd9689390d0e19'
                        key: {
                            name: 'x_2226902_nasaq2_nasaq2_table1'
                            element: 'toqa2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ec1311ba306d4627a078dd87a4e15bc1'
                        key: {
                            name: 'x_2226902_nasaq2_nasaq2_table1'
                            element: 'toqa'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fac0022ec3959750eb78961d05013197'
                        key: {
                            sys_security_acl: 'bec0022ec3959750eb78961d0501315c'
                            sys_user_role: {
                                id: '730f7d2ac3959750eb78961d05013193'
                                key: {
                                    name: 'x_2226902_nasaq2.user'
                                }
                            }
                        }
                    },
                ]
            }
        }
    }
}

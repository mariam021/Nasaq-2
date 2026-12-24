import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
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

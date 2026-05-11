frappe.ui.form.on('Asset Maintenance Request', {
    setup(frm){
        frm.set_query("asset", function(){
            return{
                filters:{
                    status:"In Use"
                }
            };
        });
    },
    after_save(frm){
        frappe.msgprint("Request Submitted Successfully");
    },
    
    refresh(frm) {
            if (!frm.is_new()) {
                if (
                    frappe.user.has_role(
                        "Maintenance Team Supervisor"
                    )
                ) {
                    frm.add_custom_button(
                        "Create Maintenance Task",
                        function() {
                            frappe.call({
                                method:
                                "estimation_nafeeh.api.create_maintenance_task",
                                args: {
                                    docname: frm.doc.name
                                },
                                callback: function(r) {
                                    if (r.message) {
                                        frappe.msgprint("Task Created: "+ r.message);
                                        frm.reload_doc();
                                    }
                                }
                            });
                        }
                    );
                }
            }
        }
    
});
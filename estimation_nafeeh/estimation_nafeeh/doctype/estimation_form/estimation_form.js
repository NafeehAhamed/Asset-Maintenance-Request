frappe.ui.form.on('Estimation form', {

    before_workflow_action: function(frm) {
        if (frm.selected_workflow_action === "submit") {
   
            return new Promise((resolve, reject) => {
   
                let dialog = new frappe.ui.Dialog({
                    title: 'Estimation Submission',
                    fields: [
                        {
                            label: 'Customer Name',
                            fieldname: 'customer_name',
                            fieldtype: 'Data',
                            default: frm.doc.customer_name,
                            read_only: 1
                        },
                        {
                            label: 'Project ID',
                            fieldname: 'project_id',
                            fieldtype: 'Link',
                            options: 'Project',
                            default: frm.doc.project_id,
                            read_only: 1
                        },
                        {
                            label: 'Project Name',
                            fieldname: 'project_name',
                            fieldtype: 'Data',
                            default: frm.doc.project_name,
                            read_only: 1
                        },
                        {
                            label: 'Total No of Employees',
                            fieldname: 'total_no_of_employees',
                            fieldtype: 'Int',
                            default: frm.doc.total_no_of_employees,
                            read_only: 1
                        },
                    ],
                    primary_action_label: 'Confirm',
                    primary_action(values) {

                        frm.set_value(
                            'total_no_of_employees',
                            values.total_no_of_employees
                        );
                        dialog.hide();
                        resolve();
                    },

                    secondary_action_label: 'Review',
                    secondary_action() {
                        dialog.hide();
                        frappe.validated = false;
                        reject();
                    }

                });
                dialog.show();
            });
        }
    }
});

frappe.ui.form.on('Estimation Item', {
    length: function(frm, cdt, cdn) {
        calculate_amount(frm, cdt, cdn);
    },
    width: function(frm, cdt, cdn) {
        calculate_amount(frm, cdt, cdn);
    },
    no_of_employees: function(frm, cdt, cdn) {
        calculate_amount(frm, cdt, cdn);
    },
    rate: function(frm, cdt, cdn) {
        calculate_amount(frm, cdt, cdn);
    }  
});

function calculate_amount(frm, cdt, cdn) {

    let row = locals[cdt][cdn];

    if (row.no_of_employees > 0) {
        row.estimation_amount =
            ((row.length || 0) * (row.width || 0) / row.no_of_employees) * (row.rate || 0);
    } else {
        row.estimation_amount = 0;
    }
    refresh_field("estimation_amount");

    calculate_totals(frm);
}

function calculate_totals(frm) {
    let total_employees = 0;
    let total_amount = 0;

    (frm.doc.estimation_table || []).forEach(row => {
        total_employees = total_employees + row.no_of_employees || 0;
        total_amount = total_amount + row.estimation_amount || 0;
    });
    frm.set_value('total_no_of_employees', total_employees);
    frm.set_value('total_estimated_amount', total_amount);
}


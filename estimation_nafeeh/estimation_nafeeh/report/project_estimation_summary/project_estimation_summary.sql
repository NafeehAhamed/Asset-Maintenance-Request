SELECT
    name AS "Estimation ID:Link/Estimation Form:130",
    customer_name AS "Customer Name:Data:180",
    project_id AS "Project ID:Link/Project:130",
    project_name AS "Project Name:Data:180",
    expected_start_date AS "Expected Start Date:Date:130",
    expected_end_date AS "Expected End Date:Date:130",
    total_no_of_employees AS "Total No of Employees:Int:130",
    total_estimated_amount AS "Total Estimated Amount:Currency:180",
    workflow_state AS "Status:Data:130",
    created_on AS "Created On:Date:130",
    created_by AS "Created By:Data:180"

FROM `tabEstimation form`
WHERE
    (IFNULL(%(project)s, '') = ''
        OR project_id = %(project)s)

    AND (IFNULL(%(customer)s, '') = ''
        OR customer_name LIKE CONCAT('%%', %(customer)s, '%%'))

    AND (IFNULL(%(from_date)s, '') = ''
        OR expected_start_date >= %(from_date)s)

    AND (IFNULL(%(to_date)s, '') = ''
        OR expected_end_date <= %(to_date)s)

    AND (IFNULL(%(work_state)s, '') = ''
        OR workflow_state = %(work_state)s)
        
ORDER BY creation DESC
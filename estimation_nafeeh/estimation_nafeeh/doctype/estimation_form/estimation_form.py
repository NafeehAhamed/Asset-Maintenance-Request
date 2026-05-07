# Copyright (c) 2026, Nafeeh Ahamed  and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document
from frappe.model.naming import make_autoname
from frappe.utils import now_datetime

class Estimationform(Document):
	pass
	def autoname(self):
		date_part = now_datetime().strftime("%d-%m-%Y")
		project = (self.project_name or "Project").replace(" ", "-")
		series = make_autoname(".###")
		self.name = f"{project}-{date_part}-{series}"

import psycopg2
import csv



connection = psycopg2.connect(

database="task_manager",

user="postgres",

password="123456",

host="localhost",

port="5432"

)



cursor = connection.cursor()



cursor.execute(
"SELECT * FROM tasks"
)



tasks = cursor.fetchall()



with open(
"tasks.csv",
"w",
newline="",
encoding="utf-8"
) as file:


    writer = csv.writer(file)



    writer.writerow(
    [
    "id",
    "title",
    "description",
    "status",
    "created_at"
    ]
    )



    writer.writerows(tasks)



print(
"CSV created"
)



cursor.close()

connection.close()
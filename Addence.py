from ast import Interactive
def fine(user_input_name):
    name=("nanda","sai","ram")
    num=[1,2,3]
    my_dict=dict(zip(num,name))
    print(my_dict)

    if user_input_name in my_dict.values():
        print(user_input_name,"is present")
    else:
        print(user_input_name,"is absent")

fine(input("enter your name:"))

a = 10
def f1():
    global a                  #global keyword is used to modify the global variable
    a = 20
    print(a)
def f2():
    print(a)

f1()
f2()

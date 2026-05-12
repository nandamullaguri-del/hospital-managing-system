a=(input("enter your name:"))
b=(input("enter your age:"))
c=(input("enter your weght:"))
d=(input("enter your body count:"))                             #nested funnction
e=(input("enter your height:"))

def outer(name):
    print("hello:",name)
    def inner(age):
        print("your age is:", age)
        def inner2(weght):
            print("your weight is:",weght)
            def inner3(body_count):
                print("your body count is :",body_count)
                def inner4(height):
                    print("your height is:",height)
                inner4(e)
            inner3(d)
        inner2(c)
    inner(b)
outer(a)




'''
enter your name:megana
enter your age:22
enter your weght:50
enter your body count:100
enter your height:4.9
hello: megana
your age is: 22
your weight is: 50
your body count is : 100
your height is: 4.9

'''
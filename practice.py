'''
print("hello")
x = input("enter your name:")
print(type(x))
y = (x)
print("welcome")
print(y) 


def add (a,b):
    return(a+b)

result=add(10,20)
print(result)

x =[100]
y =[100]
if x>y:
    print("x is greater")
elif x<y:
    print("y is greater")
else:
    print ("both are equal")
    

i=10
while i<20:
    print(i)
    i=i+1


i= 10
for i in range(10,20):
    print(i)
    i=i+1

x=lambda a,b: a+b
print(x(10,20))


numbers = [1,2,3,4,5,6,7,8,9,10]

even_numbers = list(filter(lambda x: x % 2 == 0, numbers))
odd_numbers = list(filter(lambda x: x % 2 != 0, numbers))

print("Even numbers:", even_numbers)
print("Odd numbers:", odd_numbers)


even_numbers = list(filter(lambda x: x % 2 ==0, numbers))
print ("even numbers:",even_numbers)

odd_numbers = list(filter(lambda x: x % 2!=0, numbers))
print ("odd numbers:",odd_numbers)

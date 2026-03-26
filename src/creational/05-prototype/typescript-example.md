[![](https://gitbybit.com/images/icons/cat-not-looking.svg)
![](https://gitbybit.com/images/icons/cat-open-mouth.webp)
![](https://gitbybit.com/images/icons/cat-laughing.svg)
Check out my new Git course!
Hey! Check out my new Git course!
Hey! Check out my new Git course on GitByBit.com!
Hey! Want a cool refresher on Git? Check out my new Git course on GitByBit.com!

![](https://gitbybit.com/images/icons/cat-cool.webp)
![](https://gitbybit.com/images/icons/cat-blowing.webp)
![](https://gitbybit.com/images/icons/cat-laughing2.webp)](https://gitbybit.com/)

/ [Design Patterns](/design-patterns)
/ [Prototype](/design-patterns/prototype)
/ [TypeScript](/design-patterns/typescript)

![Prototype](https://refactoring.guru/images/patterns/cards/prototype-mini.png?id=bc3046bb39ff36574c08d49839fd1c8e)

# **Prototype** in TypeScript

**Prototype** is a creational design pattern that allows cloning objects, even complex ones, without coupling to their specific classes.

All prototype classes should have a common interface that makes it possible to copy objects even if their concrete classes are unknown. Prototype objects can produce full copies since objects of the same class can access each other’s private fields.

[Learn more about Prototype](/design-patterns/prototype)

**Usage examples:** The Prototype pattern is available in TypeScript out of the box with a JavaScript’s native `Object.assign()` method.

**Identification:** The prototype can be easily recognized by a `clone` or `copy` methods, etc.

## Conceptual Example

This example illustrates the structure of the **Prototype** design pattern and focuses on the following questions:

- What classes does it consist of?
- What roles do these classes play?
- In what way the elements of the pattern are related?

#### **index.ts:** Conceptual example

```ts
/**
 * The example class that has cloning ability. We'll see how the values of field
 * with different types will be cloned.
 */
class Prototype {
  public primitive: any;
  public component: object;
  public circularReference: ComponentWithBackReference;

  public clone(): this {
    const clone = Object.create(this);

    clone.component = Object.create(this.component);

    // Cloning an object that has a nested object with backreference
    // requires special treatment. After the cloning is completed, the
    // nested object should point to the cloned object, instead of the
    // original object. Spread operator can be handy for this case.
    clone.circularReference = new ComponentWithBackReference(clone);

    return clone;
  }
}

class ComponentWithBackReference {
  public prototype;

  constructor(prototype: Prototype) {
    this.prototype = prototype;
  }
}

/**
 * The client code.
 */
function clientCode() {
  const p1 = new Prototype();
  p1.primitive = 245;
  p1.component = new Date();
  p1.circularReference = new ComponentWithBackReference(p1);

  const p2 = p1.clone();
  if (p1.primitive === p2.primitive) {
    console.log(
      "Primitive field values have been carried over to a clone. Yay!",
    );
  } else {
    console.log("Primitive field values have not been copied. Booo!");
  }
  if (p1.component === p2.component) {
    console.log("Simple component has not been cloned. Booo!");
  } else {
    console.log("Simple component has been cloned. Yay!");
  }

  if (p1.circularReference === p2.circularReference) {
    console.log("Component with back reference has not been cloned. Booo!");
  } else {
    console.log("Component with back reference has been cloned. Yay!");
  }

  if (p1.circularReference.prototype === p2.circularReference.prototype) {
    console.log(
      "Component with back reference is linked to original object. Booo!",
    );
  } else {
    console.log("Component with back reference is linked to the clone. Yay!");
  }
}

clientCode();
```

#### **Output.txt:** Execution result

```
Primitive field values have been carried over to a clone. Yay!
Simple component has been cloned. Yay!
Component with back reference has been cloned. Yay!
Component with back reference is linked to the clone. Yay!
```

#### Read next

[Singleton in TypeScript](/design-patterns/singleton/typescript/example)

#### Return

[Factory Method in TypeScript](/design-patterns/factory-method/typescript/example)

## **Prototype** in Other Languages

[![Prototype in C#](https://refactoring.guru/images/patterns/icons/csharp.svg?id=da64592defc6e86d57c39c66e9de3e58)](/design-patterns/prototype/csharp/example "Prototype in C#")
[![Prototype in C++](https://refactoring.guru/images/patterns/icons/cpp.svg?id=f7782ed8b8666246bfcc3f8fefc3b858)](/design-patterns/prototype/cpp/example "Prototype in C++")
[![Prototype in Go](https://refactoring.guru/images/patterns/icons/go.svg?id=1a89927eb99b1ea3fde7701d97970aca)](/design-patterns/prototype/go/example "Prototype in Go")
[![Prototype in Java](https://refactoring.guru/images/patterns/icons/java.svg?id=e6d87e2dca08c953fe3acd1275ed4f4e)](/design-patterns/prototype/java/example "Prototype in Java")
[![Prototype in PHP](https://refactoring.guru/images/patterns/icons/php.svg?id=be1906eb26b71ec1d3b93720d6156618)](/design-patterns/prototype/php/example "Prototype in PHP")
[![Prototype in Python](https://refactoring.guru/images/patterns/icons/python.svg?id=6d815d43c0f7050a1151b43e51569c9f)](/design-patterns/prototype/python/example "Prototype in Python")
[![Prototype in Ruby](https://refactoring.guru/images/patterns/icons/ruby.svg?id=b065b718c914bf8e960ef731600be1eb)](/design-patterns/prototype/ruby/example "Prototype in Ruby")
[![Prototype in Rust](https://refactoring.guru/images/patterns/icons/rust.svg?id=1f5698a4b5ae23fe79413511747e4a87)](/design-patterns/prototype/rust/example "Prototype in Rust")
[![Prototype in Swift](https://refactoring.guru/images/patterns/icons/swift.svg?id=0b716c2d52ec3a48fbe91ac031070c1d)](/design-patterns/prototype/swift/example "Prototype in Swift")

[![](https://refactoring.guru/images/patterns/banners/examples-ide.png?id=3115b4b548fb96b75974e2de8f4f49bc)](/design-patterns/book)

[Archive with examples](/design-patterns/book)

Buy the eBook **Dive Into Design Patterns** and get the access to archive with dozens of detailed examples that can be opened right in your IDE.

[Learn more…](/design-patterns/book)

[![Refactoring.Guru](/images/content-public/logos/logo-new.png?id=97d554614702483f31e38b32e82d8e34)](/)

- [Premium Content](/store)
  - [Design Patterns eBook](/design-patterns/book)
  - [Refactoring Course](/refactoring/course)
- [Refactoring](/refactoring)
  - [What is Refactoring](/refactoring/what-is-refactoring)
    - [Clean code](/refactoring/what-is-refactoring)
    - [Technical debt](/refactoring/technical-debt)
    - [When to refactor](/refactoring/when)
    - [How to refactor](/refactoring/how-to)
  - [Catalog](/refactoring/catalog)
  - [Code Smells](/refactoring/smells)
    - [Bloaters](/refactoring/smells/bloaters)
      - [Long Method](/smells/long-method)
      - [Large Class](/smells/large-class)
      - [Primitive Obsession](/smells/primitive-obsession)
      - [Long Parameter List](/smells/long-parameter-list)
      - [Data Clumps](/smells/data-clumps)
    - [Object-Orientation Abusers](/refactoring/smells/oo-abusers)
      - [Switch Statements](/smells/switch-statements)
      - [Temporary Field](/smells/temporary-field)
      - [Refused Bequest](/smells/refused-bequest)
      - [Alternative Classes with Different Interfaces](/smells/alternative-classes-with-different-interfaces)
    - [Change Preventers](/refactoring/smells/change-preventers)
      - [Divergent Change](/smells/divergent-change)
      - [Shotgun Surgery](/smells/shotgun-surgery)
      - [Parallel Inheritance Hierarchies](/smells/parallel-inheritance-hierarchies)
    - [Dispensables](/refactoring/smells/dispensables)
      - [Comments](/smells/comments)
      - [Duplicate Code](/smells/duplicate-code)
      - [Lazy Class](/smells/lazy-class)
      - [Data Class](/smells/data-class)
      - [Dead Code](/smells/dead-code)
      - [Speculative Generality](/smells/speculative-generality)
    - [Couplers](/refactoring/smells/couplers)
      - [Feature Envy](/smells/feature-envy)
      - [Inappropriate Intimacy](/smells/inappropriate-intimacy)
      - [Message Chains](/smells/message-chains)
      - [Middle Man](/smells/middle-man)
    - [Other Smells](/refactoring/smells/other)
      - [Incomplete Library Class](/smells/incomplete-library-class)
  - [Refactorings](/refactoring/techniques)
    - [Composing Methods](/refactoring/techniques/composing-methods)
      - [Extract Method](/extract-method)
      - [Inline Method](/inline-method)
      - [Extract Variable](/extract-variable)
      - [Inline Temp](/inline-temp)
      - [Replace Temp with Query](/replace-temp-with-query)
      - [Split Temporary Variable](/split-temporary-variable)
      - [Remove Assignments to Parameters](/remove-assignments-to-parameters)
      - [Replace Method with Method Object](/replace-method-with-method-object)
      - [Substitute Algorithm](/substitute-algorithm)
    - [Moving Features between Objects](/refactoring/techniques/moving-features-between-objects)
      - [Move Method](/move-method)
      - [Move Field](/move-field)
      - [Extract Class](/extract-class)
      - [Inline Class](/inline-class)
      - [Hide Delegate](/hide-delegate)
      - [Remove Middle Man](/remove-middle-man)
      - [Introduce Foreign Method](/introduce-foreign-method)
      - [Introduce Local Extension](/introduce-local-extension)
    - [Organizing Data](/refactoring/techniques/organizing-data)
      - [Self Encapsulate Field](/self-encapsulate-field)
      - [Replace Data Value with Object](/replace-data-value-with-object)
      - [Change Value to Reference](/change-value-to-reference)
      - [Change Reference to Value](/change-reference-to-value)
      - [Replace Array with Object](/replace-array-with-object)
      - [Duplicate Observed Data](/duplicate-observed-data)
      - [Change Unidirectional Association to Bidirectional](/change-unidirectional-association-to-bidirectional)
      - [Change Bidirectional Association to Unidirectional](/change-bidirectional-association-to-unidirectional)
      - [Replace Magic Number with Symbolic Constant](/replace-magic-number-with-symbolic-constant)
      - [Encapsulate Field](/encapsulate-field)
      - [Encapsulate Collection](/encapsulate-collection)
      - [Replace Type Code with Class](/replace-type-code-with-class)
      - [Replace Type Code with Subclasses](/replace-type-code-with-subclasses)
      - [Replace Type Code with State/Strategy](/replace-type-code-with-state-strategy)
      - [Replace Subclass with Fields](/replace-subclass-with-fields)
    - [Simplifying Conditional Expressions](/refactoring/techniques/simplifying-conditional-expressions)
      - [Decompose Conditional](/decompose-conditional)
      - [Consolidate Conditional Expression](/consolidate-conditional-expression)
      - [Consolidate Duplicate Conditional Fragments](/consolidate-duplicate-conditional-fragments)
      - [Remove Control Flag](/remove-control-flag)
      - [Replace Nested Conditional with Guard Clauses](/replace-nested-conditional-with-guard-clauses)
      - [Replace Conditional with Polymorphism](/replace-conditional-with-polymorphism)
      - [Introduce Null Object](/introduce-null-object)
      - [Introduce Assertion](/introduce-assertion)
    - [Simplifying Method Calls](/refactoring/techniques/simplifying-method-calls)
      - [Rename Method](/rename-method)
      - [Add Parameter](/add-parameter)
      - [Remove Parameter](/remove-parameter)
      - [Separate Query from Modifier](/separate-query-from-modifier)
      - [Parameterize Method](/parameterize-method)
      - [Replace Parameter with Explicit Methods](/replace-parameter-with-explicit-methods)
      - [Preserve Whole Object](/preserve-whole-object)
      - [Replace Parameter with Method Call](/replace-parameter-with-method-call)
      - [Introduce Parameter Object](/introduce-parameter-object)
      - [Remove Setting Method](/remove-setting-method)
      - [Hide Method](/hide-method)
      - [Replace Constructor with Factory Method](/replace-constructor-with-factory-method)
      - [Replace Error Code with Exception](/replace-error-code-with-exception)
      - [Replace Exception with Test](/replace-exception-with-test)
    - [Dealing with Generalization](/refactoring/techniques/dealing-with-generalization)
      - [Pull Up Field](/pull-up-field)
      - [Pull Up Method](/pull-up-method)
      - [Pull Up Constructor Body](/pull-up-constructor-body)
      - [Push Down Method](/push-down-method)
      - [Push Down Field](/push-down-field)
      - [Extract Subclass](/extract-subclass)
      - [Extract Superclass](/extract-superclass)
      - [Extract Interface](/extract-interface)
      - [Collapse Hierarchy](/collapse-hierarchy)
      - [Form Template Method](/form-template-method)
      - [Replace Inheritance with Delegation](/replace-inheritance-with-delegation)
      - [Replace Delegation with Inheritance](/replace-delegation-with-inheritance)
- [Design Patterns](/design-patterns)
  - [What is a Pattern](/design-patterns/what-is-pattern)
    - [What's a design pattern?](/design-patterns/what-is-pattern)
    - [History of patterns](/design-patterns/history)
    - [Why should I learn patterns?](/design-patterns/why-learn-patterns)
    - [Criticism of patterns](/design-patterns/criticism)
    - [Classification of patterns](/design-patterns/classification)
  - [Catalog](/design-patterns/catalog)
  - [Creational Patterns](/design-patterns/creational-patterns)
    - [Factory Method](/design-patterns/factory-method)
    - [Abstract Factory](/design-patterns/abstract-factory)
    - [Builder](/design-patterns/builder)
    - [Prototype](/design-patterns/prototype)
    - [Singleton](/design-patterns/singleton)
  - [Structural Patterns](/design-patterns/structural-patterns)
    - [Adapter](/design-patterns/adapter)
    - [Bridge](/design-patterns/bridge)
    - [Composite](/design-patterns/composite)
    - [Decorator](/design-patterns/decorator)
    - [Facade](/design-patterns/facade)
    - [Flyweight](/design-patterns/flyweight)
    - [Proxy](/design-patterns/proxy)
  - [Behavioral Patterns](/design-patterns/behavioral-patterns)
    - [Chain of Responsibility](/design-patterns/chain-of-responsibility)
    - [Command](/design-patterns/command)
    - [Iterator](/design-patterns/iterator)
    - [Mediator](/design-patterns/mediator)
    - [Memento](/design-patterns/memento)
    - [Observer](/design-patterns/observer)
    - [State](/design-patterns/state)
    - [Strategy](/design-patterns/strategy)
    - [Template Method](/design-patterns/template-method)
    - [Visitor](/design-patterns/visitor)
  - [Code Examples](/design-patterns/examples)
    - [C#](/design-patterns/csharp)
    - [C++](/design-patterns/cpp)
    - [Go](/design-patterns/go)
    - [Java](/design-patterns/java)
    - [PHP](/design-patterns/php)
    - [Python](/design-patterns/python)
    - [Ruby](/design-patterns/ruby)
    - [Rust](/design-patterns/rust)
    - [Swift](/design-patterns/swift)
    - [TypeScript](/design-patterns/typescript)

[Sign in](https://refactoring.guru/login "Sign in")
[Contact us](https://feedback.refactoring.guru/ "Contact us")

[![Refactoring.Guru](/images/content-public/logos/logo-new-mobile.png?id=ea18aa9b032eaa92835ed6d472b03b4a)](/)

[Shop Now!](/store)

- English

  [English](https://refactoring.guru/design-patterns/prototype/typescript/example "English")
  [Español](https://refactoring.guru/es/design-patterns/prototype/typescript/example "Español")
  [Français](https://refactoring.guru/fr/design-patterns/prototype/typescript/example "Français")
  [日本語](https://refactoring.guru/ja/design-patterns/prototype/typescript/example "日本語")
  [한국어](https://refactoring.guru/ko/design-patterns/prototype/typescript/example "한국어")
  [Polski](https://refactoring.guru/pl/design-patterns/prototype/typescript/example "Polski")
  [Português Brasileiro](https://refactoring.guru/pt-br/design-patterns/prototype/typescript/example "Português Brasileiro")
  [Русский](https://refactoring.guru/ru/design-patterns/prototype/typescript/example "Русский")
  [Українська](https://refactoring.guru/uk/design-patterns/prototype/typescript/example "Українська")
  [中文](https://refactoringguru.cn/design-patterns/prototype/typescript/example "中文")

- [Contact us](https://feedback.refactoring.guru/?show_feedback_form_private=true "Contact us")
- [Sign in](https://refactoring.guru/login "Sign in")

- [Home](/)
- [Refactoring](/refactoring)
- [Design Patterns](/design-patterns)
- [Premium Content](/store)
- [Git Course](https://gitbybit.com/)
- [Forum](https://refactoring.userecho.com/)
- [Contact us](https://refactoring.userecho.com/)

2014-2026 [Refactoring.Guru](/). All rights reserved.
Illustrations by [Dmitry Zhart](http://zhart.us/)

- [Terms & Conditions](/terms)
- [Privacy Policy](/privacy-policy)
- [Content Usage Policy](/content-usage-policy)
- [About us](/site-about)

**Ukrainian office:**

![Organization address](/images/content-public/icons/fa-building.svg?id=07fc08377514bd473225f627b40a1608) FOP Olga Skobeleva
Abolmasova 7
Kyiv, Ukraine, 02002
Email: support@refactoring.guru

**Spanish office:**

![Organization address](/images/content-public/icons/fa-building.svg?id=07fc08377514bd473225f627b40a1608) Oleksandr Shvets
Avda Pamplona 64
Pamplona, Spain, 31009
Email: support@refactoring.guru

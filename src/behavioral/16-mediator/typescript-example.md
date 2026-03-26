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
/ [Mediator](/design-patterns/mediator)
/ [TypeScript](/design-patterns/typescript)

![Mediator](https://refactoring.guru/images/patterns/cards/mediator-mini.png?id=a7e43ee8e17e4474737b1fcb3201d7ba)

# **Mediator** in TypeScript

**Mediator** is a behavioral design pattern that reduces coupling between components of a program by making them communicate indirectly, through a special mediator object.

The Mediator makes it easy to modify, extend and reuse individual components because they’re no longer dependent on the dozens of other classes.

[Learn more about Mediator](/design-patterns/mediator)

**Usage examples:** The most popular usage of the Mediator pattern in TypeScript code is facilitating communications between GUI components of an app. The synonym of the Mediator is the Controller part of MVC pattern.

## Conceptual Example

This example illustrates the structure of the **Mediator** design pattern and focuses on the following questions:

- What classes does it consist of?
- What roles do these classes play?
- In what way the elements of the pattern are related?

#### **index.ts:** Conceptual example

```ts
/**
 * The Mediator interface declares a method used by components to notify the
 * mediator about various events. The Mediator may react to these events and
 * pass the execution to other components.
 */
interface Mediator {
  notify(sender: object, event: string): void;
}

/**
 * Concrete Mediators implement cooperative behavior by coordinating several
 * components.
 */
class ConcreteMediator implements Mediator {
  private component1: Component1;

  private component2: Component2;

  constructor(c1: Component1, c2: Component2) {
    this.component1 = c1;
    this.component1.setMediator(this);
    this.component2 = c2;
    this.component2.setMediator(this);
  }

  public notify(sender: object, event: string): void {
    if (event === "A") {
      console.log("Mediator reacts on A and triggers following operations:");
      this.component2.doC();
    }

    if (event === "D") {
      console.log("Mediator reacts on D and triggers following operations:");
      this.component1.doB();
      this.component2.doC();
    }
  }
}

/**
 * The Base Component provides the basic functionality of storing a mediator's
 * instance inside component objects.
 */
class BaseComponent {
  protected mediator: Mediator;

  constructor(mediator?: Mediator) {
    this.mediator = mediator!;
  }

  public setMediator(mediator: Mediator): void {
    this.mediator = mediator;
  }
}

/**
 * Concrete Components implement various functionality. They don't depend on
 * other components. They also don't depend on any concrete mediator classes.
 */
class Component1 extends BaseComponent {
  public doA(): void {
    console.log("Component 1 does A.");
    this.mediator.notify(this, "A");
  }

  public doB(): void {
    console.log("Component 1 does B.");
    this.mediator.notify(this, "B");
  }
}

class Component2 extends BaseComponent {
  public doC(): void {
    console.log("Component 2 does C.");
    this.mediator.notify(this, "C");
  }

  public doD(): void {
    console.log("Component 2 does D.");
    this.mediator.notify(this, "D");
  }
}

/**
 * The client code.
 */
const c1 = new Component1();
const c2 = new Component2();
const mediator = new ConcreteMediator(c1, c2);

console.log("Client triggers operation A.");
c1.doA();

console.log("");
console.log("Client triggers operation D.");
c2.doD();
```

#### **Output.txt:** Execution result

```
Client triggers operation A.
Component 1 does A.
Mediator reacts on A and triggers following operations:
Component 2 does C.

Client triggers operation D.
Component 2 does D.
Mediator reacts on D and triggers following operations:
Component 1 does B.
Component 2 does C.
```

#### Read next

[Memento in TypeScript](/design-patterns/memento/typescript/example)

#### Return

[Iterator in TypeScript](/design-patterns/iterator/typescript/example)

## **Mediator** in Other Languages

[![Mediator in C#](https://refactoring.guru/images/patterns/icons/csharp.svg?id=da64592defc6e86d57c39c66e9de3e58)](/design-patterns/mediator/csharp/example "Mediator in C#")
[![Mediator in C++](https://refactoring.guru/images/patterns/icons/cpp.svg?id=f7782ed8b8666246bfcc3f8fefc3b858)](/design-patterns/mediator/cpp/example "Mediator in C++")
[![Mediator in Go](https://refactoring.guru/images/patterns/icons/go.svg?id=1a89927eb99b1ea3fde7701d97970aca)](/design-patterns/mediator/go/example "Mediator in Go")
[![Mediator in Java](https://refactoring.guru/images/patterns/icons/java.svg?id=e6d87e2dca08c953fe3acd1275ed4f4e)](/design-patterns/mediator/java/example "Mediator in Java")
[![Mediator in PHP](https://refactoring.guru/images/patterns/icons/php.svg?id=be1906eb26b71ec1d3b93720d6156618)](/design-patterns/mediator/php/example "Mediator in PHP")
[![Mediator in Python](https://refactoring.guru/images/patterns/icons/python.svg?id=6d815d43c0f7050a1151b43e51569c9f)](/design-patterns/mediator/python/example "Mediator in Python")
[![Mediator in Ruby](https://refactoring.guru/images/patterns/icons/ruby.svg?id=b065b718c914bf8e960ef731600be1eb)](/design-patterns/mediator/ruby/example "Mediator in Ruby")
[![Mediator in Rust](https://refactoring.guru/images/patterns/icons/rust.svg?id=1f5698a4b5ae23fe79413511747e4a87)](/design-patterns/mediator/rust/example "Mediator in Rust")
[![Mediator in Swift](https://refactoring.guru/images/patterns/icons/swift.svg?id=0b716c2d52ec3a48fbe91ac031070c1d)](/design-patterns/mediator/swift/example "Mediator in Swift")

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

  [English](https://refactoring.guru/design-patterns/mediator/typescript/example "English")
  [Español](https://refactoring.guru/es/design-patterns/mediator/typescript/example "Español")
  [Français](https://refactoring.guru/fr/design-patterns/mediator/typescript/example "Français")
  [日本語](https://refactoring.guru/ja/design-patterns/mediator/typescript/example "日本語")
  [한국어](https://refactoring.guru/ko/design-patterns/mediator/typescript/example "한국어")
  [Polski](https://refactoring.guru/pl/design-patterns/mediator/typescript/example "Polski")
  [Português Brasileiro](https://refactoring.guru/pt-br/design-patterns/mediator/typescript/example "Português Brasileiro")
  [Русский](https://refactoring.guru/ru/design-patterns/mediator/typescript/example "Русский")
  [Українська](https://refactoring.guru/uk/design-patterns/mediator/typescript/example "Українська")
  [中文](https://refactoringguru.cn/design-patterns/mediator/typescript/example "中文")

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

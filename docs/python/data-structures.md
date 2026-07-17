# Python 数据结构

## 列表

列表有顺序、可修改，适合保存同类元素集合。

```python
languages = ["Python", "JavaScript", "Go"]
languages.append("Rust")
print(languages[0])
```

## 元组

元组不可修改，适合表达固定结构或不应改变的值。

```python
window_size = (1280, 720)
width, height = window_size
```

## 字典

字典用键快速定位值。

```python
profile = {"name": "Alice", "level": 3}
profile["level"] += 1
```

## 集合

集合中的元素唯一，适合去重和成员判断。

```python
tags = {"python", "web", "python"}
assert tags == {"python", "web"}
```

## 如何选择

| 需求 | 推荐类型 |
|---|---|
| 保持顺序并允许重复 | `list` |
| 固定、不可变序列 | `tuple` |
| 键到值的映射 | `dict` |
| 去重或快速成员判断 | `set` |


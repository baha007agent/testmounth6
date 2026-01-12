import { todoListStore } from './store/todoListStore';
import { Form, Input, Select } from 'antd';
import { Button, Modal } from 'antd';
import { Card } from 'antd';
import { Flex } from 'antd';

import { useState } from 'react';
const { Meta } = Card;

const onFinish = (values) => {
  console.log('Success:', values);
};
const onFinishFailed = (errorInfo) => {
  console.log('Failed:', errorInfo);
};

export default function TodoListStore() {
  const data = todoListStore((state) => state.data);
  const addProduct = todoListStore((state) => state.addProduct);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = () => {
    setIsModalOpen(false);
    handleAdd();
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const [products, setProducts] = useState({
    id: Date.now(),
    title: '',
    categoryId: 0,
    image: '',
  });

  const [filter, setFilter] = useState(null);

  const handleAdd = () => {
    addProduct(products);

    setProducts({
      id: Date.now(),
      title: '',
      categoryId: 0,
      image: '',
    });
  };

  const dataCategories = [
    {
      id: 1,
      title: 'Электроника',
      slug: 'electronics',
    },
    {
      id: 2,
      title: 'Одежда',
      slug: 'clothes',
    },
    {
      id: 3,
      title: 'Книги',
      slug: 'books',
    },
  ];

  const filteredProducts = filter ? data.filter((product) => product.categoryId === filter) : data;
  console.log(filteredProducts);

  return (
    <div style={{ display: 'flex', alignItems: 'center', flexDirection: 'column' }}>
      <h1>Categories</h1>
      <Flex>
        <Select
          showSearch={{
            filterOption: (input, option) =>
              (option?.label ?? '').toLowerCase().includes(input.toLowerCase()),
          }}
          placeholder="Выбор категории"
          onChange={(value) => setFilter(value)}
          options={dataCategories.map((el) => ({
            label: el.title,
            value: el.id,
          }))}
        />
        <Button type="primary" onClick={showModal}>
          add product
        </Button>
      </Flex>
      {filteredProducts.map((card) => (
        <Card
          key={card.id}
          style={{ width: 300 }}
          cover={<img draggable={false} alt="example" src={card.image} />}
          actions={[]}>
          <Meta title={card.title} description={card.description} />
        </Card>
      ))}

      <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}>
        <Form
          name="basic"
          labelCol={{ span: 8 }}
          wrapperCol={{ span: 16 }}
          style={{ maxWidth: 600 }}
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off">
          <Form.Item
            label="Title"
            name="title"
            rules={[{ required: false, message: 'Please input your username!' }]}>
            <Input onChange={(e) => setProducts({ ...products, title: e.target.value })} />
          </Form.Item>

          <Form.Item
            label="image"
            name="image"
            rules={[{ required: false, message: 'Please input your username!' }]}>
            <Input onChange={(e) => setProducts({ ...products, image: e.target.value })} />
          </Form.Item>

          <p>categories</p>
          <Select
            showSearch={{
              filterOption: (input, option) =>
                (option?.label ?? '').toLowerCase().includes(input.toLowerCase()),
            }}
            placeholder="Выбор категории"
            options={dataCategories.map((el) => ({
              label: el.title,
              value: el.id,
            }))}
            onChange={(value) => setProducts({ ...products, categoryId: value })}
          />
        </Form>
      </Modal>
    </div>
  );
}

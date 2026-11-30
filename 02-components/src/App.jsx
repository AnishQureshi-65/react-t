
import './App.css'

import Card from './components/card.jsx'
import Navbar from './components/Navbar.jsx'
import Props from './3D-props/3d-props.jsx'
import Card2 from './CardsProject/Card2.jsx'
import Array from './ArrayList/Array.jsx'
import Array11 from './ArrayList/Array11.jsx'

const Application1 = () => {


const companies = [
  {
    id: 1,
    name: "Google",
    logo: "https://logo.clearbit.com/google.com",
    post: "Software Engineer",
    location: "Bangalore, India",
    salary: "12-25 LPA"
  },
  {
    id: 2,
    name: "Microsoft",
    logo: "https://logo.clearbit.com/microsoft.com",
    post: "Java Developer",
    location: "Hyderabad, India",
    salary: "10-20 LPA"
  },
  {
    id: 3,
    name: "Amazon",
    logo: "https://logo.clearbit.com/amazon.com",
    post: "SDE-1",
    location: "Bangalore, India",
    salary: "15-30 LPA"
  },
  {
    id: 4,
    name: "Infosys",
    logo: "https://logo.clearbit.com/infosys.com",
    post: "System Engineer",
    location: "Pune, India",
    salary: "3-5 LPA"
  },
  {
    id: 5,
    name: "TCS",
    logo: "https://logo.clearbit.com/tcs.com",
    post: "Assistant System Engineer",
    location: "Mumbai, India",
    salary: "3.5-7 LPA"
  },
  {
    id: 6,
    name: "Wipro",
    logo: "https://logo.clearbit.com/wipro.com",
    post: "Project Engineer",
    location: "Bangalore, India",
    salary: "3.5-6 LPA"
  },
  {
    id: 7,
    name: "Accenture",
    logo: "https://logo.clearbit.com/accenture.com",
    post: "Application Developer",
    location: "Pune, India",
    salary: "4-8 LPA"
  },
  {
    id: 8,
    name: "IBM",
    logo: "https://logo.clearbit.com/ibm.com",
    post: "Associate Software Engineer",
    location: "Noida, India",
    salary: "5-9 LPA"
  },
  {
    id: 9,
    name: "Capgemini",
    logo: "https://logo.clearbit.com/capgemini.com",
    post: "Software Engineer",
    location: "Mumbai, India",
    salary: "4-7 LPA"
  },
  {
    id: 10,
    name: "Adobe",
    logo: "https://logo.clearbit.com/adobe.com",
    post: "Frontend Developer",
    location: "Noida, India",
    salary: "12-22 LPA"
  }
];

companies.map(function (elem) {
  console.log(elem);
})


  const arr=[
    {name:"Anish0"},
    {name:"Monu1"},
    {name:"John2"},
    {name:"Doe3"},
  ];

  arr.map(function (elem) {
    console.log(elem);
  })


  return (
    <>
      <div>
        <div className="App">
          Application
          <h1>Hello React</h1>
        </div>

        <div className="card">
          <h2>Anish Qureshi</h2>
          <p>This is a card component with some content.</p>
        </div>

        <Card />

        <div className="card">
          <h2>Card Component</h2>
          <p>This is a card component with some content.</p>
        </div>

        <div className="Anish">
          <h2>Another Card Component</h2>
          <p>This is another card component with different content.</p>
        </div>

        <div className="Monu">
          <h2>Card Component</h2>
          <p>This is a card component with some content.</p>
          <Card />
        </div>

        <Card />

        <Navbar />

        <Props user="Anish" age={25}  img="https://p.turbosquid.com/ts-thumb/mp/jdTRQO/er/3dsmax0004/jpg/1638451213/1920x1080/fit_q87/2a9e169d6026a58db61a80398dafc901cd7a4a2d/3dsmax0004.jpg"/>
        <Props user="Monu" age={30} img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHWDKILPq0nBm05v10TmEHH0zt8m-fHaYwjidPz7CZAQ&s=10"/>
        <Props user="John" age={35} img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReTXFoVnm_1Qtg09-tEC5Y6cTQ7D3RanX4XlLmrns5eQ&s=10"/>
       </div>


       
<div className="card-container">
  <h1>Card Container Div</h1>

  <Card2 user="Amazon" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5efmVItlJx_eOzZ3RgDC8AaTAdIB6-bO6-mxWpicCVg&s" />

  <Card2 user="GitHub" img="https://iconlogovector.com/uploads/images/2024/04/lg-661b22765e1bf-GitHub.webp" />

  <Card2 user="Whatsapp" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPrKC9Bfefbxkqx7_9VR3SQmTr7tgR6r64Ma25osviMQ&s=10" />

  <Card2 user="Google" img="https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg" />

   <Card2 user="Instagram" img="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAJQAnQMBEQACEQEDEQH/xAAcAAAABwEBAAAAAAAAAAAAAAAAAQIEBQYHAwj/xABIEAABAwMBAwYICggFBQAAAAABAAIDBAURBhIhMQcTQVFhcXKBkaGxssHRFiIjMjZCUlV0oxQVM0Rik9LhJFNUwvA1Q0WSov/EABsBAAAHAQAAAAAAAAAAAAAAAAABAgMEBQYH/8QAPBEAAgEDAAQLBgUEAgMAAAAAAAECAwQRBRIhMQYTIkFRUmGhscHRFTI0cYGRI0Jy4fAUFjNTNYJDYvH/2gAMAwEAAhEDEQA/ANwdwQAZdrvlAlbJLbLBNsbJ2Zqtu/J6Ws9p8nWtNorQ6aVa4XyXr6Fjb2mVrT+xmTy+R7nyOc57iXOc45JJ6SVqViKwieocwA07kWUORgLDUhyH4wFBqQ5DqgLDUhsejAUGpDY9GIsNSGx2MBQCQ2PRgLASGx5RFAJDY6oigMJI4kBAAEAwiiyAGUnIB7arrW2moE9BOY3dI+q4dRHSmK1KFVYkiLdWlG5hqVI5/nSa7pTUtPf6bI+Sqox8rCT5x1hZ65tpUJY5jCaR0bOynh7Yvc/5zk/lRitKXynaifarQKKlcW1VaC3aacGOP6x7zwHfnoVxoazVerxk/dj48xOsLfjp5e5GMBu5bLWL3iw9lDWFKmHspDkOqmLDUlyHIwDDR1hIch1QHENNNL+yhkk8BhKblUjHexfJjvY5bargeFBV/wAh3uTLuKXWX3DVaivzr7oWLRcvu+r/AJDvckO4pdZfdDqr0OuvuhQtFy+76v8AkO9yQ7ml1l9x1XFv1190K/VNxH/j6v8AkO9yTx9LrL7jiubdfnX3Qf6quP3fV/yHe5Fx9LrL7h/1dv1190Jdbq5gy6iqWjthd7kfHU+svuKVzRe6a+6Gr2lji14LSOg7ijUk9w6pJrKCRN4FBJLYYMpOsACTrAHlouc9puMNbTHD4zvbnc4dIPYU1VgqsHFka6tYXNKVKe5m62+rirqKGqpzmKVgc3uKzkouMnF8xzStSlRqSpz3oxblCrXV+q6wk5ZARCzfwDRv8+VsdFU1StY9L2mm0fQ1beL6dpW9hWOsTlAUGJOsLUBTGFxAaCSeAAzkpMp4F6mN5ftOcnE1SxtRepHwRkZEDPnnwjjd3ehUd1pmMeTRWe3mKW60vCHJoLL6eb6F9tmm7NbmgU1vgDh9d7dp3lO9UlW8uKrzKTKWre16r5U2S4a0cAAo28i5DQABAAEAAQABAAW5ABzmp4J2Fk8McjTxa9oI86NSa3MVGpKDzF4K7dtEWa4NJZB+iSng+n3eUcFKp3tanz5XaWltpu7oPbLWXb67zONSaWr7A8OmHPUzj8Wdg3dxHQVaUbuNXdsZrrDStG82R2S6H5ECU/ktQsotYAMoshmqcllw5yzVFJI8f4ab4vY12/05VRfQ/EyucxHCK31biNRL3l3r9sGY3Q87c6yXpfPI7yuJWso8mlFdiLuhSxSiuxDXZTmsPqmK2UWsOKmadyc6WZFTsvFawGeQZp2uHzG/a7z0LO6UvZSlxEHsW8y2mb9uTt6e5b+19Be5p4qeF8k72sjYMve44AHWqaKcnhbyhjCU5KMVlspF35RqWCR0drpTU4OOdkdst8Q4nzK0o6KnJZqPBorXg5VqLNeWr2LeQEvKFfHk7H6NGCd2zFnHlKmrRVut+S1jwes1vy/qNXa41GTkXAN7BBH/AEpxaNtur3v1H1oOwX5O9+oXw41H94/kR/0o/Z1t1e9+ofsOw/198vUHw41H94/kR/0oezrbq97B7DsP9ffL1C+HGo/vH8iP+lJej7bq97B7DsP9ffL1B8ONSfeP5EX9KS7C36vewew7D/X3y9RcevdQsPxqqOTwoGewBNysKHMhMtAWL3Ra+rH1Lyk3WM/4qmppm/wgsPtTEtHU+Z4I1Xg1bSXIk13ly07rK23p7YRtU9WeEMhHxvBPT6VArWs6XajPX2h69mtffHpXn0E9U08VXDJDURtkikbsvY4biFHTaeUVsJypyUoPDRi2sdPvsFy5tmXUs2XQvPV0t7xu8yuKFfjI7d6OhaJ0gr2jl+8t/r9SAT+S1AiyGWTR9zdbv0vY/wC5sZ8W171EuY62Cn0paqvqZ5s+RAzjamkJ4lx9K0UXsRLhTxFCQ1HrDmoSWnrd+tL1R0eMtkkG34I3nzAqPc1uKpSmRb6sre2nU6Fs+ZusbWxtDWABoGAB0BZDtZzdtt5ZlvKLqCSsuDrZTvIpac4kA+u/t7AtBo21UYcY977jaaBsI0qXHy96W7sX7lMVoaLAEAAQABAASS2GBIbAEm2ww2Nc9wYxpc5xAaAMknqTcpJbwpSUVl7i/wBv5NXyUofX13NTOGebjZtBvec71Vz0ht5K2GWr8JlGeKUMrpZVtRWKr03XMZK/LXfHhnjyM49BCfpV41YvYXNhf0r+k2l81/OY0zQl/ferTipcDV052JT9odDvH7FW3NLi57NxjtMWCs6/J92W1egrX1rFy03UFrczU/y0e7q4jyZSbeepNA0Lcu3vI5eyWx/z5mKlWuToqAiyGPrY/Z5zxe1NVHuI1ws4ODjvPer3OwWkFlFrhlz5K4ec1BNKRuipjjvJaPRlVmlKn4SXaZ7hHPVtYx6X6mo1cogp5JiM82wux3DKokstIxlOOvNR6WefZZXTSvlkOXvcXOJ6SVqoyUVq9B1KEFCKityEpWuKAj1wAAyQBvJ4BDjEFlbyy2nRF5uLGyGFtLEd4dUEtPfjGVEq6RpU9i2lPdabtKDwnrPs9SwRcmDcfLXQk/wQ49JUOWlXzRKuXCZ/lp9/7Des5MqprSaO4xSHobLGWecZ9COOlE/eiO0uE1Nv8Sm18nn0KneLDc7M8tr6Z7WdEo3sPjUqFxCr7rL210hbXS/Clt6Of7CNPVUNFfKGpqR8jHMC89Q6/akXCcqckg7+nKrbThDe0byx7XMDmuDmkZDhwIVAcyaaeGZ7ytVkBpaGjDgagPMpaPqtwRv7z6FNs08tmq4L0p686n5cY+pD8llU6HUUkH1J4HAjtBBB9PlTl2sxTLDhLSUrRT50zWpo2ywvjeMte0tI7Cq4w0ZOLUlzHnOaN0Mr43/OY4tPeFaqWVk6zCSlFSXOJRZFjmidjb8SRNjNVZwIVw5hgSOMAX/kibmrub+kRxjyl3uVZpGWVEy3Cd8iku1+Re9RSc1YbhJnGzTvPmKr6fvozVjHWuaa7V4mCA7lfa508GUNcB0gikqJmQwsL5JHBrGt4klB1UlliJzjCLlJ4SNb0ho+ms8bKisa2a4EZLjvEXY33qpuLuVV4W4welNMVLqThTeIePz9C1Ow3sCiFL8iMn1HZqd+xNc6RrhuLedBITipTfMTIaPu6izGm/sOaK60Ffn9BrKefHERyAlJcJR3oZrW1aj/AJINfNDieCKohfHOxskT2kOY8ZBHciTaeUNwnKElKLw0ZVrjR36q2rhbWudRE/KR8TDnq/h9Csre61uTLebTQ+mP6j8Gt7/M+n9yAodS3m3U/wCj0dwmjhAwGHDgO7IOPEnZ0acnlotqujLSvLXqU039vAjamomqpnTVMr5ZXHLnvdknxo0lFYRMp0oU4qMFhInuTyTY1dQj7e23/wCT7lHuP8bKzTsc2E/p4m2Hgq450ee760MvdxaODaqUD/2KnQlyUdUstttTf/qvAZI9YlYOkLsZSWxE0HlWLmJwDKbdQPBofJB+2uvgxf71Bu5ZwZThR7tL/t5F01b9GLr+Fk9UqLDZJGd0b8ZS/UvEwfKsuMOm4BlDjAGi8llla4S3iduSCYqfPR9p3s8qi3FXPJRkeEl68q2g+1+S8y/3Gsp7fRS1dVII4om7TnKMk3sMvRozrVFTgtrMb1Nqyuvs7284+Gi+pA04yP4us+ZTqVOMFt3m/wBH6Io2kU8a0+n0K93J/XLfAuOR8T2vie5j2nIc04I8aGsmtoU4qSw1lGkaF1rJVTx2u8SbUrzswTn6x+y7t6iodailtiY/TOhY0ouvb7lvXmi/zRRzxOikaHseCHNI3EFRs42mXjJxalF4aMJ1RaXWS91FFvMbTtRE9LDw93iVnSq60MnTNHXiu7aNXn5/mRKW2TywaA+l9t8N3qOUeu+QVWm/gKn08Ubj0KAc4PPmod1/uf4uX1ypcXyUdTsPhaf6V4IjkWSYKYeKJsS0LUh1BIE26gDQ+R7fPdvBi/3qPVlkyfCn3aX18i66t+jF1/CSeqU1nG0z2jPjaX6l4mDZT3GHTgE4BQ40LBvWlqNtFp23QM3Yga47ukjJ85TTedrOY6Rqurd1JvpfcU/lauD44aK3MdhspdLIOvGA0eXPkCVB4Ze8GLaMpTrvm2LzM1ynuMNjgGUrXDBlKUwCmPcx7XscWuactI6CjzkTKKkmmb5p2uNystFWuxtzQtc7H2sb/OoUt7OX3tD+nuZ0luT7ijcr9K0Pt1WB8ZwfG7zEe1P273o0nBeo3xlP5MzkqVk15P6B+l9t8N3qOTNZ8gqtN/AVPp4o3JQzm5581H9ILn+Ll9YqQvdOp6P+FpfpXgRqSyYGEQDokuoIAmnUAaJyO/t7t4MP+9FGWsZPhV7tL/t5F11fu0tdvwknqlCo8QbM9ov42l+peJgyY406aE7OycdSHGh7MnoWzyCW00Ug4Pp2O8rQpMXlJnKbmOpXnHob8TNuVyNzbpb5T818DmjvDhn0hInLVZreC8k6NSPOn5FEQVQ1AEtTABOKYAktTAbloSJ0Wk7aHZyYtrf1EkhNN5eTmumJKV9Ux0+BXOWCQC32+L6zpnO8jf7pylvLbgvF8dUl2Lx/Yy9SMm1LBoH6YW3w3eo5IqvklVpv4Cp9PFG5FRTm5591J9Ibn+Ll9YqTFck6no/4Wl+leBG4RYJgMIYAdAMqslUEZFBhTLqhORofJAMVN2H8EPpenraes2ZPhS8xpf8AbyLnrH6K3b8JJ6pT1b/FL5Gf0X8dS/UvEw/m1UcadI1gGJDjQtY17k6uTazTcMBPytIeZeOzi0+QjxgqztaqnT+RgtO27pXjkt0tvr3nTXlhfe7KRTtBqqd3OQg/W62+MefCdqw1o7N43oe+VncZn7stj9foYy6MtJBBDhuIIwQe0KAqu3adEjNNZOZaU6qgvISdjMMldNWSe/XWKkiaeaBDp5BwYzO/xnoT0ZZ3EDSF/Czoub38y6X/ADebvBEymgZFG0NjjaGtaOAA3AJZzKcnKTlLezJOVG6NrdQNpIzllGzZJ63nefJuCXB4N3wctnStXUa2yfcv4ynFOqRoSf0D9L7b4bvUciqPklVpv/j6vyXijckwc3PPmojnUFz/ABcvrFS4Lko6nYfC0/0rwI9KwSw2hDATHbY1lp1RlyOjY0xKqNuRfeSluzWXTtji9L/ep+jp6zl9DMcJXmFL5vyLlqhu3p25M+1TSDzKbc/4ZfIz+j5at3TfajGObWX406HrA5tDjQtYl9L3eSxXMT4LqaQbE7B1dY7R7SpVrd8TPL3MrtJWavKOp+ZbV6fJmvU88dVCyaF7ZIpG7TXNO4haSMlJa0dxhJwlCTjJYaK7qTRlvvMpqI3OpasjfIwAtf4Tenv4pitbRqbVsZa2Gma9otR8qPR0fJlMqeTu9NeeYfSSs6Hc4WnyYUX+lqp7MM0NPhHaNZkpL6Z8xzb+TOtleDcqyKGPpbBl7j4yAB5E/ChPnY1X4T0or8GDb7dnr5Gg2WzUNloxT2+ERs4uPFzz1k9KlRio7EZW7u613U4ys8vw+RH6w1JDYLeXZa6skGIIus9Z7AilLBJ0Zo6d7Vxuit78vmYjLI+aV8sri+R7i5zjxcTxKCZ0mEYxioxWEhKdTFE/oEH4YW3H23+o5KltRVab/wCPqfTxRuXQmjm558v/AP165/i5fXKmU/dR1Ox+FpfpXgME6kShcYzlG0JkySbHvWAnUIbkdWsTLnkQ5Fz5M3BlzrIzxfAD5D/dWuiJcuS7DPcIFmjB9pebvHztsqo8Z2oXjzK6qrMGuwzVtLVrQl2oxprNwWL1joWsGIkWsFrCuZQ1gtcmLBe6yyv2YsS0zjl0Lju7x1FTbXSE7d4W1dBXXthSu1mWyXT69Je7bqe11jADUCnkPGOY7J8vAq/oX9CstksPtM1X0Zc0X7uV0raTDZGOGWvaR2FTMogNNbzlU11LSs26mpiib1yPDfSkyqQisyeBdOjUqPEItvsRUb9rylpmvitLDUz4wJXgiNvtd/zeodS/prZDaXlloGrUalXequjn/YzC51VVcKt9VXSulmfxcerqA6B2JEa2ttZs7ajToU1TprCX8+4zUmMiUBPxkAtHJrFzmrac4+ZG93mx7U43lFHwhnq2Eu1o2g8Ek58ed7jKJ7jVzNOWyTvcD3uJU2G46vbx1KMIvmS8BunkPHembtbXiS2NVHgmNj4x71zST2sr9bYLaxNuQlyJ/Rc4pL/AScNla6I+PePOAp+jKqhcrt2FVpam6lrLHNtNNO8LUmNMouludb7jPSkfFY74p62ngsXeU3RrSgzc21yq1GM0cBEomsPawrmuxJ1hOsHzPYhrA1xJhz0I1MPWEc2W/Ny3u3Jaqtbg8p7zi+AHeRvS1UY5GZwlh3cE/CqOxmNJYOxTadYkRqDGaEjgrGlWJMZjcgjipsJ5HMmjcklsdmsurwQ0jmIu3gXH0KRHaZDhPdLkUF835F8vtc23WasrHnHNQucO/G7z4SkjN2lB168KS52efRwCmxOpc4eE9EMd0Dc7fi9qVIj13uJx8ezK9vU4hcyq7JMrYyzFC2sTLYTZ1iDo5GvYdl7SHNPURwRRqOMk1zDc8Si0zUrNXx3KgjqBgOIw9v2XdIW1tbiNxSU0Yq6t3b1XB/xDW/2SO6xB7MMqGfMfjiOo9ij39jG6hs2SW5+Q9ZXsraWHti/5lFKqaCoo5ObqYnMd28D3FZC4oVaEsVFg0VO4hVWYPJzEYwo2RzWD5tBMGsEY0eQawh0fYj1hWucnRJakLUzg+LsTkZDimNpYVIhUwPRmMZ4gBvwp9OqSoTJGw6Nr71URvkjfTUOcvmcMEj+EHj38O9XFtGc1nciDe6Zo2sGk9afR6+hrtuo6a3UUVJSxCKGIYa3/AJ0qxSwYStWnXqOpUeWyg8qd9bzbLLTvy5xElRg8AN7W+3xBKjvNPwbsW5O6muxeb8jN1KizYhp+ARJWaJ0vPbIzjZ9qVUeEiHdzUcZLLdqY092q4iOEzj5Tkelc1vY6lece0p7Wpr0IS7Di1ihNjrZ1bGktjbkStmr5bZUc5Hl0bv2kf2h71Ksr+drPK2rnRBu7eNxDD38zLzQ18FbFtwPz1tPFveFsra6pXEdam8marUZ0ZYmju6NsgLXgOaeIIyE+0nsY2njahq60W95JdSQ5PU3CiS0fay2umvsPq6rrdNnN1htruNK3xOcPamnomyf/AI+9+otX1wvzeAn4P2z/AE35j/ek+x7Lqd79Q/aFz1u5egXwetf+m/Mf70fsey6ne/UHtC563cvQL4OWr/S/mP8Aeh7Isup3v1D9o3PW7l6BfBq0n90/Mf70a0TZr8ne/UP2lddbuXoGNN2cfuMZ8IuPtTkdH2sd0EF7RuuuOKe0W6mdtU9FBG7rEYyn4W9KHuxSGZ3VeosSm39R5w3p4jlR1frSmtUT6a3ubPXkY3HLYe13b2JmVeKeEy80ZoapcyU6uyHe/l6mR1Ess88k873SSyOLnvdxJPSnKcsm9pwjCKjHYluOalwY4GFKgwi/cmNsFZDcJntBbtRtGesAk+kJq5lhpGX4Q3XFypxXb5EzrS3mOuZWsHxJgGv7HD+3oWL03buM1WXPvK7RFxmm6T5vAgWMWfbLVs7MYm2xts7sYkNjbZ2hdJC8Pie5jhwLTgo6dadOWtB4Y1NRksSWSXp79WxDEmxL4QwfMrijp+5prE0pFfOwpS3bB4zUefn0xHgv/sp0eEkfzU+8YejnzS7joNRw9MEnlCc/uOh1H3CfZ0+sH8I4P8iXzIf3Hb9R93qD2dPpQDqOD/Il8oQ/uO36j7vUHs6fWQR1JAP3eXyhH/cdv1H3eofs2fWQg6ngH7vN5Qj/ALhodV9wfsufWRyk1ZC0bqSU97gj9v0eaL7ha0TLnkhlU6zmAPMUTAegvkJ8wHtSJadb92HeSKehov3p9xXLvqG617XMkqDFEeLIfi+fj50zLSFarveF2FtbaOtqLyo5fS9v7FWnixwGFIo1C7hIZSNVrRmSkzjhWNNiw84UuARt+h7SbRp6CGQYnl+Wl7HO6PEMBQ609ebZzfS13/VXcpLcti+hLXCjirqR9PMPiuHHpB6ColxQjXpunLcyDRqyozU48xQqyhloal0M7cEfNd0OHWFhby1qW1Rwn/8ATT0biNaGtESxqgtimzu1iQ2NtnRrEnIjIrZRZCyHsosgyFhDIMh4QyDINlDIWRJajTFJnN7EtMWmN5GJyLHYsaSsTsWPRYynYpdORJgyNqGblZUZEuEiOlZhW1GZLixq4YKt6MsodTLtyfaVfX1MV0r2bNHGdqJjh+2cOnuHpT06uFhGb07pVUYu3pPlPf2L1NWaMKOYoUd6DWQDWuooKyHm6hm0BvB6R3KNdW1O4puNRZHaNadKWYMpDmBkjmjJw4jJXPa8FCpKK3I0UZOUU2dWDeozEtnRo3JLEh4RACKMASAYaAABEABCARzeEtC0xtIE4h2I1lTsR+IzmA3qVTJECOqBx7lYUWS4EZON5VtRZLi9hPaBstFeblL+sGOkZAA9secNcc9PX3K3ot4KvTl9WtaS4p4b5/Q15kbGNaGNDQ0AAAYACcMG228sWgA//9k=" />
</div>




  <div className="array-container">
    <h1>Array of Card Components Div</h1>
    <div className="array1" >

    
    <Array />

    </div>

    <div className="Heading" >
       <h1>Array of Card2 Components</h1>
       <p>Below is an array of Card2 components rendered using the map function.</p>

  </div>

   <div className="array2" > 

     <Array />

   </div>
   <h1>Array of Array3 Components List</h1>
   <div className="array3" >
    

    <div className="array3-arr0" >

      <Array11 name={arr[0].name}/>
    </div>
    <div className="array3-arr1" >  

      <Array11 name={arr[1].name}/>
      
    </div>
    <div className="array3-arr2" >  

      <Array11 name={arr[2].name}/>
    </div>
    <div className="array3-arr3" >  

      <Array11 name={arr[3].name}/>
    
    </div>

    </div>

    <div className="array3-map" >


    </div>

  </div>

    </>
  )
}

export default Application1

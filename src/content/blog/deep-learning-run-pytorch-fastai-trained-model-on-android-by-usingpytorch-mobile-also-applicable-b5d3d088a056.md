---
title: "Deep Learning: Run Pytorch+FastAI trained model on Android by using Pytorch Mobile (also applicable to iOS)"
description: "In this brief blog entry I will train a simple classifier using the FastAI library and explain how to run it on a simple demo Android App by using Pytorch…"
pubDate: "2021-07-30T23:11:18.000Z"
thumbnail: "/thumbnails/deep-learning-run-pytorch-fastai-trained-model-on-android-by-usingpytorch-mobile-also-applicable-b5d3d088a056.png"
mediumClaps: 40
updatedDate: "2021-08-03T11:50:53.687Z"
tags: ["deep-learning", "android", "pytorch", "ios", "fastai"]
---
## Introduction

In this brief blog entry I will train a simple classifier using the [FastAI library](https://docs.fast.ai/) and explain how to run it on a simple demo Android App by using [Pytorch Mobile](https://pytorch.org/mobile/home/). [Always follow the links for guides and more info](https://www.linkedin.com/in/mcros22/). If you are non-beginer with deep learning and FastAI, please get straight to the point and go to **\[Let’s do it\]** section. If you don’t know anything about Android it’s ok (I didn’t when I start writing this).

<figure>
  <img src="/images/deep-learning-run-pytorch-fastai-trained-model-on-android-by-usingpytorch-mobile-also-applicable-b5d3d088a056/01.jpeg" alt="" />
  <figcaption>The app will allow the user to upload an image from the gallery and classify between cat and dog. It will do it natively, processing it on the&nbsp;device.</figcaption>
</figure>

## Preconcepts

Totally avoid these sections if you know what the subtitle topic is.

### Pytorch

[A tensor library using GPUs and CPUs](https://pytorch.org/docs/stable/index.html). Similar to TensorFlow but better designed because it’s much pythonic, much more flexible, and equally faster. Mainly designed for deep learning (it has a wide collection of ‘deep learning abstraction’) but you can also use it as a GPU optimized numpy.

### FastAI

FastAI is an amazing library that makes incredible easy to train Deep Learning Pytorch models but super flexible and potent because it has a very well designed layered API. It was created by [Jeremy Howard](https://twitter.com/jeremyphoward) a distinguished research scientist (and very practical guy!) who wants to “make deep learning accessible for all”. I totally recommend [FastAI courses](https://course.fast.ai/) as one of the best deep learning courses. They also recently lunched a [fantastic book](https://github.com/fastai/fastbook) based on the library.

### Pytorch Mobile

A runtime -still beta release when writing this post- that allows easily deploy models on mobile staying entirely within the PyTorch ecosystem. Here there is a [Hello World](https://pytorch.org/mobile/android/) (this post is strongly based on it) and here there is [An Overview of the PyTorch Mobile Demo Apps](https://pytorch.org/blog/mobile-demo-apps-overview/).

## Motivation

I created this guide to provide a step by step guide of how to run natively mobile FastAI trained models. I found many other very contributing blog entries but they provided solutions based on cloud web services:

-   “[FastAi and Render: Quick and easy way to create and deploy Computer Vision Models](https://medium.datadriveninvestor.com/fastai-and-render-quick-and-easy-way-to-create-and-deploy-computer-vision-models-14fd3f903cfc)”: creates a Web App by using a cloud provider called Render that make super trivial to deploy webservices.
-   “[How to Make a Cross-Platform Image Classifying App With Flutter and Fastai](https://betterprogramming.pub/how-to-make-a-cross-platform-image-classifying-app-with-flutter-and-fastai-2a6af6701535)”: uses Render to provide a webservice and show how to use Flutter, an SDK created by Google that allows you to easily make an App that take pictures from camera/gallery and query the webservice.
-   “[Deploying Deep Learning Models On Web And Mobile (uses Heroku)](https://reshamas.github.io/deploying-deep-learning-models-on-web-and-mobile/)”: uses a well known option: Flask (for python webservice creation) + Heroku (hosting and deployment system). It provides an App (for Android AND iOS as it uses Expo, an open-source platform for making universal native apps for both) but it doesn’t dive on how the app is created.
-   “[How to deploy Machine Learning models on Android and IOS with Telegram Bots](https://medium.com/analytics-vidhya/how-to-deploy-machine-learning-models-on-android-and-ios-with-telegram-bots-a6fb16922741)”: a wonderful idea to make our model accessible! To provide them through Telegram Bot API. It explains how (very easy!) and how to host/deploy it on Heroku.

But many times we want to run it directly on the device (like a cellphone) for many reasons: latency or connectivity problems, preserving privacy or interactive use cases (like a prediction strongly integrated with the camera in a real-time way). Some FastAI forum entries ask/talk about it:

-   “[Inference locally on device, state of fast.ai/pytorch](https://forums.fast.ai/t/inference-locally-on-device-state-of-fast-ai-pytorch/39595)” (Mar 19)
-   “[How to deploy your model in production on android platform](https://forums.fast.ai/t/how-to-deploy-your-model-in-production-on-android-platform/40311)” (Mar 19)
-   “[Pytorch came out with a mobile version. Can we get a Fastai Mobile too?](https://forums.fast.ai/t/pytorch-came-out-with-a-mobile-version-can-we-get-a-fastai-mobile-too/61863)” (Jan 20)

In the last post it’s mentioned that it is super easy to run a Pytorch model using Pytorch Mobile but I wanted to do a guide explaining how. Also it’s important to port (maybe with a non-trivial re-implementation) all the pre-processing used at test time in our native platform. Anyway, remember that in Deep Learning we usually don’t over pre-process the data (just image crop or resize for image + normalization) and leave all the responsibility of feature extraction to the classifier BUT sometimes (for instance in many FastAI application examples) the image it’s not a natural image but a product of other signal processing (see [this](https://www.splunk.com/en_us/blog/security/deep-learning-with-splunk-and-tensorflow-for-security-catching-the-fraudster-in-neural-networks-with-behavioral-biometrics.html) or [this](https://towardsdatascience.com/sound-classification-using-images-68d4770df426)).

## Requirements

For running this tutorial you should have:

-   [FastAI + Pytorch](https://docs.fast.ai/#Installing) installed (FastAI conda installation will install pytorch).
-   Item above you would want to do in an environment with GPU (for training). If you don’t have one you can use [Collab](https://course.fast.ai/start_colab) or [Papperspace](https://course.fast.ai/start_gradient) cloud solutions. If you feel lazy for see how to use them you can execute in CPU (In my i7 7th Gen it took around 30 minutes and consumed ~7GB RAM). But I strongly suggest that you take your time and see how these free sites work!
-   [Android SDK](https://developer.android.com/studio#command-tools) \+ [Android NDK](https://developer.android.com/ndk/downloads). I’m going to use [Android Studio](https://developer.android.com/studio) for opening the project (but it’s not strictly required).

## Let’s do it

The code is available on [github.com/mariano22/fastai-android-demo](https://github.com/mariano22/fastai-android-demo)

### Training the model

The training pipeline could be found on [this notebook](https://github.com/mariano22/fastai-android-demo/blob/main/TrainingModel.ipynb). Also explained step by step what we do. But let’s review the most important things:

-   **Data-loading and training** is almost the same as [Chapter 5](https://github.com/fastai/fastbook/blob/master/05_pet_breeds.ipynb) of fastbook. A one-epoch fine tuning cycle (just train the head) will be fine (the pre-trained model is trained in ImageNet so it would be trivial for it to extract features to classify cats vs dogs).

```python
pets = DataBlock(blocks = (ImageBlock, CategoryBlock),
                 get_items=get_image_files, 
                 splitter=RandomSplitter(seed=42),
                 get_y=using_attr(lambda x : 'cat' if x[0].isupper() else 'dog', 'name'),
                 item_tfms=Resize(224, ResizeMethod.Squish),
                 batch_tfms=[])
dls = pets.dataloaders(path/"images")

learn = cnn_learner(dls, resnet18, metrics=error_rate)
learn.fine_tune(1)
```

-   **Don’t forget any piece of the pipeline:** on the mobile we will have a picture and we wonder about the prediction (probabilities of cat vs dog).

When `Learner.predict` we do: Preprocessing → `Learn.model` → Activation

We must add the Softmax activation when saving the model to export. After it, we can follow the same steps that [HelloWorld Pytroch Mobile](https://pytorch.org/mobile/android/) for trace and saving the model.

<figure>

```python
import torch
import torchvision
from torch.utils.mobile_optimizer import optimize_for_mobile

final_model = nn.Sequential(learn.model,nn.Softmax()).to('cpu')

final_model.eval()
example = torch.rand(1, 3, 224, 224).cpu()
traced_script_module = torch.jit.trace(final_model, example)
traced_script_module_optimized = optimize_for_mobile(traced_script_module)
traced_script_module_optimized._save_for_lite_interpreter("./model_saved.ptl")
```

<figcaption>In the notebook it is explained with more detail why we add Softmax. Don’t skip reading it unless you understand why I’m adding Softmax. It will improve your pytorch and Deep Learning insight.</figcaption>
</figure>

In the notebook we also dive in how to show the preprocessing pipeline and be sure we can mimic natively on the device (where we don’t have DataLoaders nor other FastAI things):

Preprocessing = `dls.after_item` → `dls.before_batch` → `dls.after_batch`

### Integrating on Android App

The main file in Android project is on `MainActivity.java`. The code is very commented and easy to understand.

-   `onCreate` function inits everything. Also it’s the place where we load `my_model.pt` (stored in the assets folder).
-   The button triggers the function `addFileOnClick` (the assosciation is made on the `activity_main.xml` file). There we call the gallery and `onActivityResult` is where we take the image choosed by the user, call `showPredictionCatOrDog` and show it result.
-   `showPredictionCatOrDog` is the function where (the very simple) magick occurs: loads the image as tensor, normalizes it with imagenet stats, runs the model on it and calcs the predicted class (with the maximum probability).

The inference (module.forward) could be slow. In a real world application should not be done in the main thread or it will block the app.

<figure>

```java
// Code below is for checking that load + tensor convert to float + normalization is the same here and in Android
Bitmap assetImage = BitmapFactory.decodeFile(assetFilePath(this, "cat1.jpg"));
final Tensor tensor = TensorImageUtils.bitmapToFloat32Tensor(assetImage,
        TensorImageUtils.TORCHVISION_NORM_MEAN_RGB, TensorImageUtils.TORCHVISION_NORM_STD_RGB, MemoryFormat.CHANNELS_LAST);
System.out.println("inputTensor[100,200,0] = " + tensor.getDataAsFloatArray()[0+100*3+200*3*720]);
System.out.println("inputTensor[44,123,2] = " + tensor.getDataAsFloatArray()[2+44*3+123*3*720]);
```

<figcaption>For people as mistrustful as me, I left a code (in the last part of the notebook + in <code>onCreate</code> function before model loading) for checking that image loading is doing the same in Android than in python.</figcaption>
</figure>

```python
import torchvision
norm_tfsm = torchvision.transforms.Normalize(
   mean=[0.485, 0.456, 0.406],
   std=[0.229, 0.224, 0.225]
)

t = norm_tfsm(tensor(Image.open('./image-examples/cat1.jpg')).float().permute(2,0,1)/255)
t[0,200,100], t[2,123,44]
```

### Validation on cellphone

I’m very mistrustful person as I said, so I decided to include a piece of code for validating the dataset on the cellphone. That’s why I included all the dataset on the asset folder. Feel free to change `RUN_VALIDATION` to `true` to see the accuracy on some of the dataset images (I limit the percentage of images used by using `RUN_VALIDATION_PCT`). This validation on cellphone is not conceptually valid as some of this images were used for training (a conceptually good implementation would use the validation images used by the valid DataLoader only).

## Final comment

I always think that the best part of an article is their comments. I love them. So I would 100% appreciate that you comment what you think about the article, if it helped you, if you have improvements or suggestions. Thanks!


